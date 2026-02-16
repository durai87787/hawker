import { IonButton } from '@ionic/react';
import './ExploreContainer.css';
import { useHistory } from "react-router";




interface ContainerProps {
  name: string;
}

const ExploreContainer: React.FC<ContainerProps> = ({ name }) => {
  const history = useHistory();
  return (
    <div id="container">
      <IonButton onClick={() => history.push("/home")}>
  Go To Home
</IonButton>

      {/* <strong>{name}</strong> */}
      {/* <p>Explore <a target="_blank" rel="noopener noreferrer" href="https://ionicframework.com/docs/components">UI Components</a></p> */}
    </div>
  );
};

export default ExploreContainer;
