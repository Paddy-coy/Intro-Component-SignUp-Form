import { createContext } from "react";
import SignUPForm from "../SignUpForm";

export const Title = createContext()



const App = () => {
    const title = "Learn to code by watching others"

    return <div>
      <Title.Provider value={title}>
        
        <SignUPForm/>
        
        </Title.Provider>  
    </div>
}

export default App;