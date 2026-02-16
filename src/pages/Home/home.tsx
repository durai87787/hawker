import {
  IonPage,
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardContent,
  IonButton,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonInput,
  IonHeader,
  IonToolbar,
  IonButtons,
  IonMenuButton,
  IonTitle
} from "@ionic/react";
import { useState } from "react";
import "./home.css";

interface Item {
  id: number;
  name: string;
  price: number;
  image: string;
}

const items: Item[] = [
  {
    id: 1,
    name: "Beef Burger",
    price: 14.9,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
  },
  {
    id: 2,
    name: "Fish & Chips",
    price: 14.9,
    image: "https://images.unsplash.com/photo-1579888944880-d98341245702"
  },
  {
    id: 3,
    name: "Ribeye Steak",
    price: 24.9,
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141"
  },
  {
    id: 4,
    name: "Aglio Olio",
    price: 14.9,
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e"
  },
  {
    id: 5,
    name: "Chicken Chop",
    price: 14.9,
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
  },
  {
    id: 6,
    name: "Lamb Shank",
    price: 24.9,
    image: "https://images.unsplash.com/photo-1600891963935-0b3c7b3e7e0c"
  }
];


const Home: React.FC = () => {
  const [segment, setSegment] = useState("main");
  const [cart, setCart] = useState<{ [key: number]: number }>({});

  const increase = (id: number) => {
    setCart({ ...cart, [id]: (cart[id] || 0) + 1 });
  };

  const decrease = (id: number) => {
    if (!cart[id]) return;
    setCart({ ...cart, [id]: cart[id] - 1 });
  };

  const total = items.reduce(
    (sum, item) => sum + (cart[item.id] || 0) * item.price,
    0
  );

  return (
    <IonPage>
        <IonHeader>
      <IonToolbar className="toolbar">
        <IonButtons slot="start">
          <IonMenuButton />
        </IonButtons>
        <IonTitle>Restaurant POS</IonTitle>
      </IonToolbar>
    </IonHeader>
      <IonContent>
      
        {/* Tabs */}
        <IonSegment  value={segment} onIonChange={(e) => setSegment(e.detail.value as string)}
>
          <IonSegmentButton value="app" className="segment">
            <IonLabel>Appetiser</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="main" className="segment">
            <IonLabel>Main Course</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="drink" className="segment">
            <IonLabel>Hot Drinks</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="dessert" className="segment">
            <IonLabel>Desserts</IonLabel>
          </IonSegmentButton>
        </IonSegment>

        <IonGrid>
          <IonRow>
            {/* LEFT SIDE MENU */}
            
            <IonCol size="8">
              <IonRow>
                {items.map(item => (
                  <IonCol size="6" key={item.id}>
                    <IonCard className="menu-card">
                      <img src={item.image} alt={item.name} />
                      <IonCardContent>
                        <div className="card-footer">
                          <span>{item.name}</span>
                          <span>${item.price.toFixed(2)}</span>
                        </div>

                        <div className="qty-controls">
                          <IonButton
                            size="small"
                            onClick={() => decrease(item.id)}
                          >
                            -
                          </IonButton>

                          <IonInput
                            value={cart[item.id] || 0}
                            readonly
                            className="qty-input"
                          />

                          <IonButton
                            size="small"
                            onClick={() => increase(item.id)}
                          >
                            +
                          </IonButton>
                        </div>
                      </IonCardContent>
                    </IonCard>
                  </IonCol>
                ))}
              </IonRow>
            </IonCol>

            {/* RIGHT SIDE SALE PANEL */}
            <IonCol size="4">
              <div className="sale-panel">
                <h3>Current Sale:</h3>

                {items.map(item =>
                  cart[item.id] > 0 ? (
                    <p key={item.id}>
                      {cart[item.id]} x {item.name} ($
                      {(cart[item.id] * item.price).toFixed(2)})
                    </p>
                  ) : null
                )}

                <hr />
                <h2>Charge ${total.toFixed(2)}</h2>
              </div>
            </IonCol>
          </IonRow>
        </IonGrid>

      </IonContent>
    </IonPage>
  );
};

export default Home;
