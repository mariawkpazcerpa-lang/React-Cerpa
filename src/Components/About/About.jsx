import "./About.css";
import { Helmet } from 'react-helmet-async';


export const About = () => {
  return (
    <div className="About"> 
      <Helmet>
        <title>Sobre Nosotros | Oniric</title>
        <meta
          name="description"
          content="Descubre nuestra historia y pasión por la moda. En Oniric creamos ropa de ensueño que combina estilo, comodidad y calidad con prendas únicas."
        />
      </Helmet>
    <img src="src\assets\Oniric-logo.png" alt="Oniric ~ Ropa de Ensueño" />
    <h1>Sobre Nosotros</h1>
    <h3>Descubre nuestra historia y pasión por la moda. 
      En Oniric, nos dedicamos a crear ropa de ensueño que combina estilo, comodidad y calidad.
      Nuestro equipo de diseñadores talentosos trabaja incansablemente para ofrecerte prendas únicas que reflejen tu personalidad y te hagan sentir especial.
      Desde la selección de los mejores materiales hasta la atención meticulosa a los detalles, cada pieza que creamos es una expresión de nuestra pasión por la moda. Únete a nosotros en este viaje y descubre cómo Oniric puede transformar tu estilo y elevar tu confianza.
    </h3>
    </div>
  );
};