import Alert from "react-bootstrap/Alert";
import Container from "react-bootstrap/Container";

const Welcome = function () {
  return (
    <Container className="my-4">
      <Alert variant="success">
        <Alert.Heading>Benvenuto su EpiBooks!</Alert.Heading>
        <p>Il tuo negozio di libri online</p>
      </Alert>

      <h2 className="mt-3">Scopri il tuo prossimo libro preferito </h2>
    </Container>
  );
};

export default Welcome;
