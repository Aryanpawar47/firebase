const { useState } = React;


// Firebase Config
const firebaseConfig = {

  apiKey: "AIzaSyCJP5nwO7_c-MOVolm_8CnFIKrDxcQMTN4",

  authDomain: "gymmgmt-73808.firebaseapp.com",

  projectId: "gymmgmt-73808",

  storageBucket: "gymmgmt-73808.firebasestorage.app",

  messagingSenderId: "766665712305",

  appId: "1:766665712305:web:9d460453971f800abd3890",

  measurementId: "G-M2DBKE8PHP"
};


// Initialize Firebase
firebase.initializeApp(firebaseConfig);

const db = firebase.firestore();


function App() {

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");



  const saveData = async (e) => {

    e.preventDefault();

    try {

      await db.collection("users").add({

        name: name,

        email: email,

        createdAt: new Date()

      });

      alert("Data Stored Successfully");

      setName("");

      setEmail("");

    } catch (error) {

      console.log(error);

      alert("Error");
    }
  };


  return (

    <div className="container">

      <h1>Gym Registration</h1>

      <form onSubmit={saveData}>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit..!">

          Register

        </button>

      </form>

    </div>
  );
}


ReactDOM.createRoot(document.getElementById("root")).render(<App />);