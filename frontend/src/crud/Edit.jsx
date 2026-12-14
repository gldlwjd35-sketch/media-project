import {useState, useEffect} from 'react';
import api from '../api/axios'

function Edit({id, onHome ,onBack}) {  
    const [content , setContent] = useState(null);  
    const [error , setError] = useState(''); 

    useEffect(()=>{
      async  function  selectOne(){
        try{
            console.log('try ~~')
            const  response = await api.get(`/mariadb/contents/${id}`);
            console.log(response)
            setContent(response.data)
            setError('')
        }catch(error) {
            console.error(error);
            setError('콘텐츠 조회에 실패했습니다. ');
        }
      } 
      selectOne()
    },[id])

    async function onDelete(id) {
        try {
            await api.delete(`/mariadb/contents/${id}`);
            alert('삭제 성공');
            onBack();  // 목록 화면으로 이동
        } catch (error) {
            console.error(error);
            setError('콘텐츠 삭제에 실패했습니다.');
        }
    }

    return (
        <main>
           <div> EDIT : {id} ,  {error}
            { content && (
             <table boredr='1'>
                <tbody>
                    <tr><td> 번호 </td> <td> {content.id} </td></tr>  
                    <tr><td> 제목 </td> <td> {content.title}  </td></tr>   
                    <tr><td> 카테고리</td> <td> {content.category}  </td></tr>   
                    <tr><td> 내용 </td> <td> {content.description}  </td></tr>    

                    <tr> <td colspan='2' align='center'> 
                         <a href="#" onClick={onHome}> 처음으로 </a> &emsp;&emsp;
                         <a href="#" onClick={()=> onDelete(content.id)}>삭제</a>&emsp;&emsp;
                         <a href="#" onClick={onBack}> 목록보기 </a>
                         </td></tr>                     
                </tbody> 
             </table>
             )}
            </div>           
        </main>
    );
}
export default Edit;