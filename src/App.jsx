import { useState, useEffect } from 'react'

function App() {
  const stockData = {
  "rows": [
    {
      "id": "electronics",
      "label": "Electronics",
      "value": 1400, //this value needs to be calculated from the children values (800+700)
      "children": [
        {
          "id": "phones",
          "label": "Phones",
          "value": 800
        },
        {
          "id": "laptops",
          "label": "Laptops",
          "value": 700
        }
      ]
    },
    {
      "id": "furniture",
      "label": "Furniture",
      "value": 1000, //this need to be calculated from the children values (300+700)
      "children": [
        {
          "id": "tables",
          "label": "Tables",
          "value": 300
        },
        {
          "id": "chairs",
          "label": "Chairs",
          "value": 700
        }
      ]
    }
  ]
}
  const [ stockDetails, setStockDetails ] = useState([]);
    
    useEffect(() => {
      let stock = []
      stockData.rows.map((d,i) => {
        d.dataId = i+1;
        d.parentId = i+1;
        d.input = 0;
        d.variance = 0;
        d.childrenData = false;
        stock.push(d);
        d.children.map((j,k) => {
          d.dataId = stock.length +1;
          j.parentId = i+1;
          j.input = 0;
          j.variance = 0;
          j.childrenData = true;
          stock.push(j);
          return j
        })
        return d
      })
      console.log(stock,"stock")
      setStockDetails(stock);
      
    }, [])

    useEffect(() => {
  console.log(stockDetails)
    },[stockDetails])
    
   const handleStockData = (e,i) => {
     let data = stockDetails;
     data[i].input = (e.target.value || e.target.value == 0) ? parseInt(e.target.value) : e.target.value;
     setStockDetails(data);
     console.log(stockDetails)
   }
   
   const handleAllocationPercentage = (e,i) => {
     let data = stockDetails
      let input = data[i].input
     let value = data[i].value
     data[i].value = (value/100)*input
     data[i].variance = input;
      let parentDataIndex = 0;
     if(data[i].childrenData) {
     data.map((d,j) => {
       parentDataIndex = (d.childrenData === false && d.parentId === data[i].parentId) ? j : parentDataIndex
     })
     let filterData = data.filter(k => k.parentId === data[i].parentId && k.childrenData === false);
     let totalValueofParent = filterData.reduce((acc,cur) => {
         return acc+cur.value
     },0)
       let parentPrevValue = data[parentDataIndex].value
      data[parentDataIndex].value = totalValueofParent
      let parentDiffValue = totalValueofParent - parentPrevValue
      data[parentDataIndex].variance = parentDiffValue/parentPrevValue * 100 
     }
    
     data[i].input = 0;
     setStockDetails(data)
   }
   
   const handleAllocationValue = (e,i) => {
     let data = stockDetails;
     let input = data[i].input
     let value = data[i].value
     data[i].variance = (input - value) / value * 100 ;
     data[i].value = input;
      let parentDataIndex = 0;
     if(data[i].childrenData) {
     data.map((d,j) => {
       parentDataIndex = (d.childrenData === false && d.parentId === data[i].parentId) ? j : parentDataIndex
     })
     let filterData = data.filter(k => k.parentId === data[i].parentId && k.childrenData === false);
     let totalValueofParent = filterData.reduce((acc,cur) => {
         return acc+cur.value
     },0);
       let parentPrevValue = data[parentDataIndex].value
      data[parentDataIndex].value = totalValueofParent
     let parentDiffValue = totalValueofParent - parentPrevValue
      data[parentDataIndex].variance = parentDiffValue/parentPrevValue * 100 
     }
    
     data[i].input = 0;
     setStockDetails(data)
   }
    

  return (
    <>
     <table>
     <thead>
            <tr>
                <th>Label</th>
                 <th>Value</th>
                  <th>Input</th>
                   <th>Allocation %</th>
                    <th>Allocation Val</th>
                     <th>Variance</th>
            </tr>
            </thead>
             <tbody>
            {stockDetails.length > 0 ? stockDetails.map((data,i) => { 
               return ( <tr key={"stock-"+i}>
                <td>{data.label}</td>
                 <td>{data.value}</td>
                  <td>
                    <input type="number" name="input" value={data.input} onChange={(e) => handleStockData(e,i)}/>
                  </td>
                   <td>
                     <button name="allocationPercentage" onClick={(e) => handleAllocationPercentage(e,i) }> Allocation % </button>
                   </td>
                   <td>
                     <button name="allocationValue" onClick={(e) => handleAllocationValue(e,i) }>Allocation Val </button>
                   </td>
                    <td>
                    {data.variance} %
                   </td>
            </tr> )
             }) : <tr></tr>}
             </tbody>
        </table>
    </>
  )
}

export default App


