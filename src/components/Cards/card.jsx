import styled from "styled-components";

//  Container
const CrdContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  max-width: 920px;
  max-height: 500px;
  margin: 110px auto;
  border-radius: 16px;
  overflow: hidden;

  /* Responsive */
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

// Card
const Card = styled.div`
  background-color: ${(props) => props.bgcolor};
  color: ${(props) => props.color};
  border-radius: 0;
  padding: 48px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-10px);
  }

  img {
    width: 64px;
    height: 40px;

    margin-bottom: 35px;
  }

  h2 {
    font-size: 15px;
    text-transform: uppercase;
    margin-bottom: 25px;
  }

  p {
    font-size: 0.95rem;
    line-height: 1.6;
    margin-bottom: 83px;
  }

  button {
    background-color: ${(props) => props.color};
    color: ${(props) => props.bgcolor};
    border: none;
    margin-bottom: 48px;
    padding: 12px 28px;
    border-radius: 24px;
    font-weight: 600;
    cursor: pointer;
    transition: 0.3s;

    &:hover {
      background: transparent;
      color: ${(props) => props.color};
      border: 2px solid ${(props) => props.color};
    }
  }
`;

const Cards = () => {
  const cars = [
    {
      id: 1,
      title: "Sedans",
      text: "Choose a sedan for its affordability and excellent fuel economy. Ideal for cruising in the city or on your next road trip.",
      button: "Learn More",
      img: "./sedans.svg",
      bgcolor: "#E28625",
      color: "#F2F2F2",
    },
    {
      id: 2,
      title: "SUVs",
      text: "Take an SUV for its spacious interior, power, and versatility. Perfect for your next family vacation and off-road adventures.",
      button: "Learn More",
      img: "./suvs.svg",
      bgcolor: "#006971",
      color: "#F2F2F2",
    },
    {
      id: 3,
      title: "Luxury",
      text: "Cruise in the best car brands without the bloated prices. Enjoy the enhanced comfort of a luxury rental and arrive in style.",
      button: "Learn More",
      img: "./luxury.svg",
      bgcolor: "#004140",
      color: "#F2F2F2",
    },
  ];

  return (
    <CrdContainer>
      {cars.map((car) => (
        <Card key={car.id} bgcolor={car.bgcolor} color={car.color}>
          <img src={car.img} alt={car.title} />
          <h2>{car.title}</h2>
          <p>{car.text}</p>
          <button>{car.button}</button>
        </Card>
      ))}
    </CrdContainer>
  );
};

export default Cards;
