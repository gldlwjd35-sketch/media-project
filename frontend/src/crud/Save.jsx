import {useState, useEffect} from 'react';
import api from '../api/axios'

function Save({ onBack }) { 

    const [title , setTitle] = useState('');  
    const [category , setCategory] = useState('');  
    const [description , setDescription] = useState('');  
    const [error , setError] = useState('');  
   
    function resetForm(){
      setTitle('');
      setCategory('');
      setDescription('');
      setError('');
    }

    async  function  insert(e){
        e.preventDefault();

        const content={
          title : title,
          category : category,
          description :  description
        }

        if ( !title.trim() ||  !category.trim() ||  !description.trim() ){
            alert('모든 값을 입력해주세요!!')
            return 
        }

        try{
            
            setError('')
            console.log('try ~~')

            const  response = await api.post('/mariadb/contents',content );
            console.log(' 저장성공 ~~')
            alert('저장성공' + response.data.message)
            onBack() ;

        }catch(error) {
            console.error(error);
            setError(' 저장 실패 ');
        } finally{
          
        }
    }

    return (
        <main>

           <div> {error} </div>
           <div>
             { error  && { error }  }
             <form onSubmit = { insert } >
              <table border="1">
                <tbody>
                <tr><td>title</td>
                   <td><input  type='text' name='title'  value={title}
                           onChange={(e)=>setTitle(e.target.value)  } required  /></td></tr>
                <tr><td>category</td>
                   <td><input  type='text' name='category'  id='category' 
                               value={category} onChange={(e)=>setCategory(e.target.value) }  required  /></td></tr>
                <tr><td>description</td>
                   <td><input   type='text' name='description'  id='description' 
                                value={description} onChange={(e)=>setDescription(e.target.value) }  required  /></td></tr>
                <tr><td colspan='2' align='center' >
                  <input  type='submit' value='저장하기' />
                  <button  type="button" onClick={resetForm}  > 초기화 </button>
                   </td></tr>
                </tbody>              
              </table> 
             </form>             
           </div>
        </main>
    );
}
export default Save;