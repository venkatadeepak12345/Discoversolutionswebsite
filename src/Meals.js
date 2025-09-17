import axios from 'axios';
import React, { useEffect, useState } from 'react';

const Meals = () => {
  const [meals, setMeals] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios("http://localhost:4002/meals")
      .then((res) => {
        setMeals(res.data.meals || []);
      })
      .catch((err) => {
        console.log("Error fetching meals:", err);
      });
  }, []);

  const filteringMeals = meals.filter((meal) => {
    const values = search.toLowerCase();
    return (
      meal.idMeal?.toString().includes(values) ||
      meal.strMeal?.toLowerCase().includes(values) ||
      meal.strCategory?.toLowerCase().includes(values) ||
      meal.strArea?.toLowerCase().includes(values)
    );
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>Meals Search Here....</h2>

      <input
        type="text"
        placeholder="Food Search Here....."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "20px", marginBottom: "30px", width: "300px" }}
      />

      <table border="3" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>Id</th>
            <th>idMeal</th>
            <th>strMeal</th>
            <th>strCategory</th>
            <th>strArea</th>
            <th>strMealThumb</th>
          </tr>
        </thead>
        <tbody>
          {filteringMeals.length > 0 ? (
            filteringMeals.map((meal, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{meal.idMeal}</td>
                <td>{meal.strMeal}</td>
                <td>{meal.strCategory}</td>
                <td>{meal.strArea}</td>
                <td>
                  <img
                    src={meal.strMealThumb}
                    alt={meal.strMeal}
                    width="50"
                    height="50"
                  />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" style={{ textAlign: "center" }}>
                No matching products found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Meals;
