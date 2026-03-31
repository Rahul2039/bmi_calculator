import { useState } from "react";

function BMICalculator() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState("");
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    if (!weight || !height || weight <= 0 || height <= 0) {
      alert("Please enter valid values");
      return;
    }

    const h = height / 100;
    const result = weight / (h * h);
    const bmiValue = result.toFixed(2);

    setBmi(bmiValue);

    // Category logic
    if (bmiValue < 18.5) {
      setCategory("Underweight");
    } else if (bmiValue < 25) {
      setCategory("Normal");
    } else if (bmiValue < 30) {
      setCategory("Overweight");
    } else {
      setCategory("Obese");
    }
  };

  const reset = () => {
    setWeight("");
    setHeight("");
    setBmi("");
    setCategory("");
  };

  return (
    <div style={styles.container}>
      <h2>BMI Calculator</h2>

      <input
        type="number"
        placeholder="Enter weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
        style={styles.input}
      />

      <input
        type="number"
        placeholder="Enter height (cm)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
        style={styles.input}
      />

      <button onClick={calculateBMI} style={styles.button}>
        Calculate
      </button>

      <button onClick={reset} style={styles.reset}>
        Reset
      </button>

      {bmi && (
        <div>
          <h3>Your BMI: {bmi}</h3>
          <p>{category}</p>
        </div>
      )}
    </div>
  );
}

// Simple styling
const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    padding: "20px",
    width: "300px",
    margin: "auto",
    border: "1px solid #ccc",
    borderRadius: "10px",
    boxShadow: "0px 0px 10px rgba(0,0,0,0.1)"
  },
  input: {
    display: "block",
    width: "90%",
    margin: "10px auto",
    padding: "8px"
  },
  button: {
    margin: "10px",
    padding: "10px",
    cursor: "pointer"
  },
  reset: {
    margin: "10px",
    padding: "10px",
    backgroundColor: "red",
    color: "white",
    cursor: "pointer"
  }
};

export default BMICalculator;