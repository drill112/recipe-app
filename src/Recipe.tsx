interface RecipeProps {
  title: string;
  image: string;
  description: string;
  ingredients: string[];
  steps: string[];
  onBack: () => void;
}

export default function Recipe({
  title,
  image,
  description,
  ingredients,
  steps,
  onBack,
}: RecipeProps) {
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", fontFamily: "Arial" }}>
      <button
        onClick={onBack}
        style={{
          marginTop: "20px",
          marginBottom: "20px",
          padding: "10px 20px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          cursor: "pointer",
          background: "#f2f2f2",
        }}
      >
        ← Назад
      </button>

      <h1 style={{ textAlign: "center" }}>{title}</h1>

      <img
        src={image}
        style={{
          width: "100%",
          borderRadius: "15px",
          margin: "20px 0",
        }}
      />

      <p style={{ fontSize: "18px" }}>{description}</p>

      <h2>Ингредиенты</h2>
      <ul style={{ fontSize: "18px" }}>
        {ingredients.map((item) => (
          <li>{item}</li>
        ))}
      </ul>

      <h2>Шаги приготовления</h2>
      <ol style={{ fontSize: "18px", lineHeight: "1.5" }}>
        {steps.map((s) => (
          <li style={{ marginBottom: "10px" }}>{s}</li>
        ))}
      </ol>
    </div>
  );
}

