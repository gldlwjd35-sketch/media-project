import {useState} from 'react';

import  Edit  from "./crud/Edit"
import  List  from "./crud/List"
import  Save  from "./crud/Save"

function App() {     
    const [ page, setPage ] =useState('')
    const [selectedid , setSelectedId] = useState(null)

    function onBack() {
        setPage('list');
    }

    function onHome() {
        setPage('home');
    }

    function  showDetail(id){
        setSelectedId(id);
        setPage('edit')
    }

    return (
        <main>
           <h1> React (수정1) </h1>
           <nav>
            <button onClick={()=> setPage('home')}>처음으로</button>
            <button onClick={()=> setPage('list')}>목록보기</button>
            <button onClick={()=> setPage('save')}>저장하기</button>
 
           </nav>
           <section>
            
           { page == 'home' && ( "홈" ) }
          
           { page == 'list' && <List  onSelect={showDetail} />  }

           { page =='edit' && ( <Edit id = {selectedid} onHome={onHome} onBack={() => setPage('list')} /> )}
           { page == 'save' && <Save  onBack={onBack}  /> }

          
           </section>
        </main>
    );
}
export default App;