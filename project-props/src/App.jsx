import Header from './Components/Header.jsx'
import Sidebar from './Components/Sidebar.jsx'
import Mainpage from './Components/Mainpage.jsx'
import Face from './assets/Face.jpeg'
import Flower from './assets/Flower.jpeg' 
import Human from './assets/Human.jpeg'
import Mount from './assets/Mount.jpeg'
import Nature from './assets/Nature.jpeg'
import Orange from './assets/Orange.jpeg' 
import Sunglass from './assets/Sunglass.jpeg'
import Water from './assets/Water.jpeg'


function App()
{
  return(
    <>
    <Header button="Search"
    
    ></Header>
    <Sidebar></Sidebar>
    
    <Mainpage
    Face={Face}
    Flower={Flower}
    Human={Human}
    Mount={Mount}
    Nature={Nature}
    Orange={Orange}
    Sunglass={Sunglass}
    Water={Water}
    ></Mainpage>
    </>
    
  );
}
export default App