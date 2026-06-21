import { useState } from "react";
import "./Color.css"
function Color()
{
    const [color,setColor]=useState("#ff0000");
    const [copied, setCopied]=useState(false)
    function handleClick()
    {
        navigator.clipboard.writeText(color);
        setCopied(true);
        setTimeout(()=>{
            setCopied(false);
        },2000);
    }
    return(
        <div className="container">
            <div className="heading">Color Picker</div>
            <div className="color-container">
                <label htmlFor="colorpicker" className="label">Choose the color:</label>
                <input type="color" 
                value={color} 
                onChange={(e)=>setColor(e.target.value)} 
                className="input-field"
                id="colorpicker"/>
            </div>
            <div className="previewcolor" style={{backgroundColor:color}}>
            </div>
            <div className="hexvalue">{color}</div>
            <button onClick={()=>handleClick()} className="button">{copied?"Copied":"Copy to Clipboard"}</button>
        </div>
    )
}
export default Color;