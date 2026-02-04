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
  const [ stockDetails, setStockDetails ] = useState(stockData);
    
    useEffect(() => {
      let stock = []
      stockDetails.map((d,i) => {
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
      
    })
    
   const handleStockData = (e,i) => {
     let data = stockDetails
     data[i].input = e.target.value;
     setStockDetails(data)
   }
   
   const handleAllocationPercentage = (e) => {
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
     }
     data[parentDataIndex].value = totalValueofParent
      let parentDiffValue = totalValueofParent - parentValue
      data[parentDataIndex].variance = parentDiffValue/parentValue * 100 
     data[i].input = "";
     setStockDetails(data)
   }
   
   const handleAllocationValue = (e) => {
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
     },0)
     }
     data[parentDataIndex].value = totalValueofParent
     let parentDiffValue = totalValueofParent - parentValue
      data[parentDataIndex].variance = parentDiffValue/parentValue * 100 
     data[i].input = "";
     setStockDetails(data)
   }
    

  return (
    <div>
     <table>
            <tr>
                <th>Label</th>
                 <th>Value</th>
                  <th>Input</th>
                   <th>Allocation %</th>
                    <th>Allocation Val</th>
                     <th>Variance</th>
            </tr>
            {stockDetails.rows.map((data,i) => { 
                <tr>
                <td>{data.label}</td>
                 <td>{data.Value}</td>
                  <td>
                    <input type="Number" name="stockValue" onChange={(e) => handleStockData(e,i)} />
                  </td>
                   <td>
                     <button name="Allocation %" onClick={(e) => handleAllocationPercentage(e,i) }  /> 
                   </td>
                   <td>
                     <button name="Allocation value" onClick={(e) => handleAllocationValue(e,i) }  /> 
                   </td>
                    <td>
                    {data.variance} %
                   </td>
            </tr>
             })}
        </table>
    </div>
  )
}

export default App


