import img1 from './casque.jpg'

function card(par){
    let divim ={
        marginLeft:"30px",
        marginTop:"50px",
        width:"250px",
        height :"350px",
    }
    let img ={
        width:"150px",
        marginTop:"15px",
    }
    let h1={
        marginTop:"15px",
        fontFamily:"Arial",
        fontSize: "20px",
    }
    let p={
        fontFamily:"Arial",
        fontSize: "14px",
        marginRight :"120px"
    }
    let h4 ={
        fontFamily:"Arial",
        marginTop:"-5px",
        marginRight :"195px"
    }

    let btn1 ={
        height:"40px",
        width:"90px",
        marginRight:"10px",
        border :"none",
    }
    let btn2={
        height:"40px",
        width:"90px",
        marginLeft:"10px",
        backgroundColor: "rgba(205, 6, 255, 1)",
        border :"none",
        color:"white"
    }

    return(
        <div style={divim}>
        <img src={img1} alt="casques" style={img}/>
        <h1 style={h1}>Wireles bluetooth headset</h1>
        <p style={p}>Shipped in 3-4 days</p>
        <h4 style={h4}>$35.99</h4>
        <button style={btn1}>Add cart</button>
        <button style={btn2}>Buy</button>
        </div>
    )
    
    
}
export default card;