import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase";

export const saveUserToFirestore = async (user) => {
  const userRef = doc(db, "users", user.uid);

  await setDoc(
    userRef,
    {
      uid: user.uid,
      email: user.email,
      provider: user.providerData[0]?.providerId,
      createdAt: new Date(),
    },
    { merge: true } // prevents overwrite
  );
};
