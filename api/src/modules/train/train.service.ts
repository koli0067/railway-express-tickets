import { trainCollection, type Train } from "./train.model";


const loadAllTrains = async(): Promise<Train[]> => {
    const cursor = trainCollection.find();
    return cursor.toArray();
}

export default {
    loadAllTrains
}

// const fakeTrains: Train[] = [
   
//   {
//     "_id": "674c8f1a2b3c4d5e6f7a8b9c",
//     "name": "Suborno Express",
//     "number": "701",
//     "destination": "Chattogram",
//     "departureTime": "07:00",
//     "arrivalTime": "12:15",
//     "timezone": "Asia/Dhaka",
//     "fare": {
//       "amountMinor": 45000,
//       "currency": "BDT"
//     },
//     "capacity": 100,
//     "confirmedCount": 35,
//     "creatmedAt": "2026-12-01T08:00:00.000Z",
//     "updatedAt": "2026-12-01T09:30:00.000Z"
//   },
//   {
//     "_id": "674c8f1a2b3c4d5e6f7a8b9d",
//     "name": "Sonar Bangla Express",
//     "number": "787",
//     "destination": "Chattogram",
//     "departureTime": "17:00",
//     "arrivalTime": "22:00",
//     "timezone": "Asia/Dhaka",
//     "fare": {
//       "amountMinor": 65000,
//       "currency": "BDT"
//     },
//     "capacity": 100,
//     "confirmedCount": 100,
//     "creatmedAt": "2026-12-01T07:15:00.000Z",
//     "updatedAt": "2026-12-01T10:05:00.000Z"
//   }

// ];