import Tarjeta from "./components/Tarjeta";
import "./styles.css";

function App() {
  return (
    <div className="contenedor">
      <Tarjeta
        nombre="Ada Lovelace"
        profesion="Matemática y pionera de la computación"
        imagen="https://upload.wikimedia.org/wikipedia/commons/a/a4/Ada_Lovelace_portrait.jpg"
        descripcion="Considerada la primera programadora de la historia."
      />
      <Tarjeta
        nombre="Alan Turing"
        profesion="Matemático y criptógrafo"
        imagen="https://upload.wikimedia.org/wikipedia/commons/a/a1/Alan_Turing_Aged_16.jpg"
        descripcion="Padre de la computación moderna, descifró códigos en la Segunda Guerra Mundial."
      />
      <Tarjeta
        nombre="Grace Hopper"
        profesion="Científica de la computación"
        imagen="https://upload.wikimedia.org/wikipedia/commons/3/37/Grace_Hopper_and_UNIVAC.jpg"
        descripcion="Inventora del compilador y pionera en el desarrollo de lenguajes de programación."
      />
    </div>
  );
}

export default App;
