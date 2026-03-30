import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [page, setPage] = useState(1);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const limit = 10;
  
  const fetchRecipes = () => {
    axios.get("http://localhost:3000/recipes").then((res) => {
      setRecipes(res.data);
      setPage(1);
    });
  };
  const searchRecipes = (query) => {
    if (!query) {
      fetchRecipes();
      return;
    }
    axios.get(`http://localhost:3000/recipes/search?q=${query}`).then((res) => {
      setRecipes(res.data);
      setPage(1);
    });
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  useEffect(() => {
    searchRecipes(searchTerm);
  }, [searchTerm]);

  const total = recipes.length;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const currentRecipes = recipes.slice(startIndex, endIndex);

  return (
    <div className="home">
      <div className="glass-container">
        <div className="glass-header">
          <h2>Recipe Explorer</h2>
          <p style={{ opacity: 0.8 }}>Discover and cook your favorite meals</p>
        </div>

        <div className="glass-controls">
          <input
            type="text"
            className="glass-input"
            placeholder="Search for recipes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            className="glass-btn"
            onClick={() => {
              setSearchTerm("");
              fetchRecipes();
            }}
          >
            Reset
          </button>
        </div>

        <div className="table-wrapper">
          <table className="glass-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Cuisine</th>
                <th>Rating</th>
                <th>Total Time</th>
                <th>Serves</th>
              </tr>
            </thead>
            <tbody>
              {currentRecipes.map((recipe) => (
                <tr key={recipe._id} onClick={() => setSelectedRecipe(recipe)}>
                  <td>{recipe.title}</td>
                  <td>{recipe.cuisine}</td>
                  <td>⭐ {recipe.rating}</td>
                  <td>⏱ {recipe.total_time}</td>
                  <td>👥 {recipe.serves}</td>
                </tr>
              ))}
              {currentRecipes.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center", padding: "30px" }}>
                    No recipes found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="pagination-controls">
          <button
            className="glass-btn"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Prev
          </button>
          <span>Page {page} of {Math.max(1, Math.ceil(total / limit))}</span>
          <button
            className="glass-btn"
            disabled={page >= Math.ceil(total / limit) || total === 0}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      </div>

      {selectedRecipe && (
        <div className="modal-overlay" onClick={() => setSelectedRecipe(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{selectedRecipe.title}</h3>
              <span className="cuisine-badge">{selectedRecipe.cuisine}</span>
            </div>

            <div className="modal-body">
              <p><strong>Description:</strong> {selectedRecipe.description || "No description available."}</p>
              <div style={{ display: 'flex', gap: '20px', margin: '20px 0' }}>
                <p><strong>Total Time:</strong> {selectedRecipe.total_time}</p>
                <p><strong>Prep Time:</strong> {selectedRecipe.prep_time}</p>
                <p><strong>Cook Time:</strong> {selectedRecipe.cook_time}</p>
              </div>
              
              <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '20px 0' }} />
              
              <h4 style={{ marginBottom: '15px' }}>Nutrition Information</h4>
              <table className="nutrition-table">
                <tbody>
                  <tr>
                    <td>Calories</td>
                    <td style={{ textAlign: "right" }}>{selectedRecipe.nutrients?.calories || "-"}</td>
                  </tr>
                  <tr>
                    <td>Protein</td>
                    <td style={{ textAlign: "right" }}>{selectedRecipe.nutrients?.proteinContent || "-"}</td>
                  </tr>
                  <tr>
                    <td>Sugar</td>
                    <td style={{ textAlign: "right" }}>{selectedRecipe.nutrients?.sugarContent || "-"}</td>
                  </tr>
                  <tr>
                    <td>Fat</td>
                    <td style={{ textAlign: "right" }}>{selectedRecipe.nutrients?.fatContent || "-"}</td>
                  </tr>
                  <tr>
                    <td>Sodium</td>
                    <td style={{ textAlign: "right" }}>{selectedRecipe.nutrients?.sodiumContent || "-"}</td>
                  </tr>
                  <tr>
                    <td>Carbs</td>
                    <td style={{ textAlign: "right" }}>{selectedRecipe.nutrients?.carbohydrateContent || "-"}</td>
                  </tr>
                  <tr>
                    <td>Cholesterol</td>
                    <td style={{ textAlign: "right" }}>{selectedRecipe.nutrients?.cholesterolContent || "-"}</td>
                  </tr>
                </tbody>
              </table>
              
              <div style={{ textAlign: 'center', marginTop: '25px' }}>
                <button className="glass-btn" onClick={() => setSelectedRecipe(null)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
