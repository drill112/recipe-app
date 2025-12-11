import { useState } from "react";
import Recipe from "./Recipe";

const dishes = [
  {
    id: 1,
    title: "Паста Карбонара",
    image: "/carbonara.jpg",
    description: "Итальянская паста с беконом, сливками и пармезаном.",
    ingredients: [
      "Спагетти — 200 г",
      "Бекон — 100 г",
      "Сливки — 120 мл",
      "Яйцо — 1 шт",
      "Пармезан — 50 г",
      "Соль, перец",
    ],
    steps: [
      "Отварите спагетти до мягкости.",
      "Обжарьте бекон до золотистой корочки.",
      "Смешайте сливки, яйцо и тёртый пармезан.",
      "Добавьте пасту на сковороду к бекону.",
      "Влейте соус, перемешайте и прогрейте 1 минуту.",
    ],
  },
  {
    id: 2,
    title: "Суши Филадельфия",
    image: "/philadelphia.jpg",
    description: "Ролл с лососем, огурцом и сливочным сыром.",
    ingredients: [
      "Рис — 200 г",
      "Лосось — 150 г",
      "Нори — 1 лист",
      "Сливочный сыр — 80 г",
      "Огурец — 1 шт",
    ],
    steps: [
      "Приготовьте рис для суши.",
      "Разложите нори и распределите рис.",
      "Добавьте огурец и сыр.",
      "Сверху выложите ломтики лосося.",
      "Сверните ролл и нарежьте острым ножом.",
    ],
  },
  {
    id: 3,
    title: "Тирамису",
    image: "/tiramisu.jpg",
    description: "Нежный итальянский десерт с кофе и маскарпоне.",
    ingredients: [
      "Савоярди — 200 г",
      "Маскарпоне — 250 г",
      "Кофе эспрессо — 150 мл",
      "Яйца — 2 шт",
      "Сахар — 60 г",
      "Какао для посыпки",
    ],
    steps: [
      "Сварите крепкий кофе и остудите.",
      "Отделите белки от желтков.",
      "Взбейте желтки с сахаром, добавьте маскарпоне.",
      "Белки взбейте и аккуратно вмешайте.",
      "Окуните печенье в кофе и выложите слой.",
      "Покройте кремом, повторите слои.",
      "Поставьте в холодильник на 4 часа.",
    ],
  },
];

export default function App() {
  const [selectedDish, setSelectedDish] = useState<number | null>(null);

  if (selectedDish !== null) {
    const d = dishes.find((x) => x.id === selectedDish)!;
    return (
      <Recipe
        title={d.title}
        image={d.image}
        description={d.description}
        ingredients={d.ingredients}
        steps={d.steps}
        onBack={() => setSelectedDish(null)}
      />
    );
  }

  return (
    <div style={{ fontFamily: "Arial", background: "#fafafa", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", paddingTop: "20px" }}>Рецепты блюд</h1>
      <p style={{ textAlign: "center", marginBottom: "40px" }}>
        Нажмите на блюдо, чтобы посмотреть рецепт
      </p>

      {dishes.map((d) => (
        <div
          key={d.id}
          onClick={() => setSelectedDish(d.id)}
          style={{
            display: "flex",
            alignItems: "center",
            margin: "30px auto",
            width: "65%",
            padding: "20px",
            background: "white",
            borderRadius: "15px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            cursor: "pointer",
            transition: "0.2s",
          }}
        >
          <img
            src={d.image}
            style={{
              width: "200px",
              height: "150px",
              objectFit: "cover",
              borderRadius: "12px",
              marginRight: "25px",
            }}
          />
          <div>
            <h2 style={{ margin: 0 }}>{d.title}</h2>
            <p style={{ marginTop: "10px", fontSize: "17px" }}>{d.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}



