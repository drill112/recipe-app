interface RecipeProps {
  title: string;
  image: string;
  description: string;
}

function RecipeCard({ title, image, description }: RecipeProps) {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        marginBottom: "40px",
        alignItems: "center",
      }}
    >
      <img src={image} style={{ width: "300px", borderRadius: "10px" }} />

      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default RecipeCard;
