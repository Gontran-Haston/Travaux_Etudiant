import { RSocketClient, Utf8Encoders } from 'rsocket-core';
import RSocketWebSocketClient from 'rsocket-websocket-client';
// import { updateNotifications } from "@/context/NotificationsContext"
import { Flowable } from 'rsocket-flowable';
import { on } from 'events';

const transport = new RSocketWebSocketClient({ url: 'ws://localhost:8080/rsocket' });
const RsocketClient = new RSocketClient({
  setup: {
    keepAlive: 60000,
    lifetime: 180000,
    dataMimeType: 'application/json',
    metadataMimeType: 'message/x.rsocket.routing.v0',
  },
  transport,
});

export function subscribeSensorStream(route, onData, onError){

  RsocketClient.connect().subscribe({
    onComplete: (socket) => {
      socket.requestStream({
        data: '',
        // metadata: String.fromCharCode('notifications'.length) + 'notifications',
        metadata: String.fromCharCode(route.length) + route,
      }).subscribe({
        onNext: payload => {
          console.log("Donnée reçue :", payload.data);
          // Mettre à jour l'interface utilisateur avec la nouvelle donnée
          onData(payload.data);
          // updateNotifications(payload.data);
        },
        onComplete: () => {
          console.log("Flux de données terminé.");
        },
        onError: error => {
          console.error("Erreur de flux :", error);
          if(onError) onError(error);
        },
        // Méthode de souscription RSocket pour le contrôle de flux
        onSubscribe: subscription => {
          subscription.request(2147483647); // Demande un flux illimité de données
        }
      });
    },
    onError: error => {console.error("Échec de la connexion RSocket :", error); if(onError) onError(error);},
  });
}