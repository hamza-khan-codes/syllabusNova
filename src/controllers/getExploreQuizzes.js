import { db } from "@/firebase/config";
import { getCustomDataAll } from "@/services/firestoreService"
import { collection, getDocs, query, where } from "firebase/firestore"

const getExploreQuizzes = async () => {
     try {
         const q = query(collection(db, "tests"),
             where("publish.status", "==", "completed"),
             where("publish.visibility", "==", "public")
         )
         const querySnapshot = await getDocs(q);
     
         const data = querySnapshot.docs.map((doc) => ({
             ID: doc.id,
             DATA: doc.data(),
         }));
         return data
     } catch (error) {
         console.error(error)
        throw error
     }

}

export default getExploreQuizzes
