    import React, { useState } from 'react';

    export default function Textform(props) {
    const [text, setText] = useState('');

    const handleUpClick = () => {
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert("Converted to UpperCase", "success");
    }

    const handleLoClick = () => {
        let newText = text.toLowerCase();
        setText(newText);
        props.showAlert("Converted to LowerCase", "success");
    }

    const handleClearClick = () => {
        let newText = '';
        setText(newText);
        props.showAlert("All text cleared", "success");
    }

    const handleOnChange = (event) => {
        setText(event.target.value);
    }

    const handleExtraSpaces = () => {
        let newText = text.split(/[ ]+/);
        setText(newText.join(" "));
        props.showAlert("Extra spaces removed", "success");
    }
    

    const handleCopy = () => {
        navigator.clipboard.writeText(text);
        props.showAlert("Copied to clipboard", "success");
    }

    return (
        <>
        <div className="container" style={{ color: props.mode === 'dark' ? 'white' : '#042743' }}>
            <h1 className="mb-4">Enter the text to analyze below</h1> 
            <div className="mb-3">
            <textarea 
                className="form-control" 
                value={text} 
                onChange={handleOnChange} 
                style={{ 
                backgroundColor: props.mode === 'dark' ? '#6c757d' : 'white', 
                color: props.mode === 'dark' ? 'white' : 'black' 
                }} 
                placeholder="Enter Text Here" 
                id="textbox" 
                rows="8" 
            />
            </div>
            {/* Dynamic button colors using props.btnColor */}
            <button disabled={text.length === 0} className={`btn btn-${props.btnColor} mx-1 my-1`} onClick={handleUpClick}>Convert to Uppercase</button>
            <button disabled={text.length === 0} className={`btn btn-${props.btnColor} mx-1 my-1`} onClick={handleLoClick}>Convert to Lowercase</button> 
            <button disabled={text.length === 0} className={`btn btn-${props.btnColor} mx-1 my-1`} onClick={handleClearClick}>Clear Text</button>
            <button disabled={text.length === 0} className={`btn btn-${props.btnColor} mx-1 my-1`} onClick={handleCopy}>Copy Text</button> 
            <button disabled={text.length === 0} className={`btn btn-${props.btnColor} mx-1 my-1`} onClick={handleExtraSpaces}>Remove Extra Spaces</button>  
            
        </div> 

        <div className="container my-3" style={{ color: props.mode === 'dark' ? 'white' : '#042743' }}>
            <h2>Your text summary</h2>
            <p>
            {text.split(/\s+/).filter((element) => { return element.length !== 0; }).length} words and {text.length} characters
            </p>
            <p>
            {0.008 * text.split(/\s+/).filter((element) => { return element.length !== 0; }).length} Minutes read
            </p>
            <h2>Preview</h2>
            <p>{text.length > 0 ? text : "Enter something in the textbox above to preview it here"}</p>
        </div>
        </>
    );
    }