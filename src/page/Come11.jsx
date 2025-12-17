import { useState } from "react"
import { useNavigate } from "react-router-dom";

function Come11() {
    const[색상변경, set색상변경]=useState(false);
    const 페이지이동=useNavigate();

  return (
    <>  
    <div style={{
        width: '100vw',
        height: '100vh',
        backgroundColor: 색상변경 ? 'white':'black',
        color: 색상변경 ? 'black':'white'
        
    }}>
        <h1>Hello World</h1>
        <input type="button" value="다크모드 전환"
        onClick={()=>set색상변경(!색상변경)} />
        <input type="button"></input>
    </div>  
    </>
  )
}

export default Come11