const ExcelJS = require('exceljs');
const path = require('path');

module.exports = async data=>{
    const workbook=new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Egg Sales');

    sheet.columns=[
        {header:'Name',key:'name',width:20},
        {header:'Number of Eggs',key:'numberOfEggs',width:20},
        {header:'Total Price',key:'price',width:15},
        {header:'Date',key:'date',width:20}
    ]

    data.forEach(d=>sheet.addRow(d));
    console.log(data);
    const filePath=path.join(__dirname,'../egg_sales.xlsx');
    await workbook.xlsx.writeFile(filePath);

    return filePath;

}
