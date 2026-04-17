//https://github.com/exceljs/exceljs Документация библиотеки

import { useState, useEffect, use } from 'react'
import ExcelJS from 'exceljs';          // Для работы с Excel, установить в проект: npm i --save-dev exceljs`
import { saveAs } from 'file-saver';    // Для сохранения файла, установить в проект: npm i --save-dev @types/file-saver`
import Link from 'next/link';

interface IArrayPhones {
    Department: IDepartment
}
interface IDepartment {
    Id: string,
    DepId: number,
    DepName: string,
    Cabinets: []
}

function borderThin(sheet: ExcelJS.Worksheet, cell: string) {
    sheet.getCell(cell).border = { top: { style: 'thin' }, left: { style: 'thin' }, bottom: { style: 'thin' }, right: { style: 'thin' } };
    return null;
}

async function LoadPhones() {
    try {
        // const res = await fetch('api/phonebook');
        const res = await fetch('api/departments');
        const resJson = await res.json();
        return resJson;
    }
    catch (error) {
        console.error('Error load json from server.', error);
        return null;
    }
}

async function exportToFile() {
    const phonesJson: IArrayPhones[] = await LoadPhones();
    if(!phonesJson) return null;
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('My Sheet');

    worksheet.getColumn(4).values = ['', '', '', '']
    worksheet.getColumn(1).width = 15;
    worksheet.getColumn(2).width = 65;
    worksheet.getColumn(3).width = 15;
    worksheet.getColumn(4).width = 20;
    worksheet.mergeCells('A1:D1');
    worksheet.getCell('A1').alignment = { horizontal: 'center' }
    borderThin(worksheet, 'A1')
    worksheet.getColumn(1).header = ['Телефонный справочник']

    let currentrow = worksheet.getRow(2)
    worksheet.getCell('A2').alignment = { horizontal: 'center', vertical: 'middle' }
    borderThin(worksheet, 'A2')
    worksheet.getCell('B2').alignment = { horizontal: 'center', vertical: 'middle' }
    borderThin(worksheet, 'B2')
    worksheet.getCell('C2').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true }
    borderThin(worksheet, 'C2')
    worksheet.getCell('D2').alignment = { horizontal: 'center', vertical: 'middle', wrapText: true }
    borderThin(worksheet, 'D2')

    worksheet.getCell('A2').value = 'Кабинет'
    worksheet.getCell('B2').value = 'Абонент'
    worksheet.getCell('C2').value = 'Внутренний номер'
    worksheet.getCell('D2').value = 'Внешний номер'

    // Обработка массива объектов отделений ********************************************************************
    let row: number = 3;

    for (let index = 0; index < phonesJson.length; index++) {
        // Массив отделений
        const element: IDepartment = phonesJson[index].Department;
        worksheet.mergeCells(`'A'${row}':D'${row}`);
        worksheet.getCell(`'A'${row}`).alignment = { horizontal: 'center' };
        worksheet.getCell(`'A'${row}`).font = { bold: true };
        worksheet.getCell(`'A'${row}`).value = element.DepName;
        borderThin(worksheet, `'A'${row}`);
        // Массив Кабинетов
        for (let index = 0; index < element.Cabinets.length; index++) {
            const cabinet: { CabName: string, Phones: [] } = element.Cabinets[index];
            row++
            let previos_row: number = row;
            // Массив телефонов
            if (cabinet.Phones) {
                for (let index = 0; index < cabinet.Phones.length; index++) {
                    const phone: { InternalNumber: string, CityNumber: string, MobileNumber: string, Abonents: [] } = cabinet.Phones[index];
                    let previos_abonent_row: number = row;
                    // Массив абонентов
                    if (phone.Abonents) {
                        for (let index = 0; index < phone.Abonents.length; index++) {
                            const abonent: { Name: string, SubName: string } = phone.Abonents[index];
                            worksheet.getCell(`'B'${row}`).alignment = { horizontal: 'left', vertical: 'middle', wrapText: true };
                            borderThin(worksheet, `'B'${row}`);
                            worksheet.getCell(`'B'${row}`).value = (!abonent.Name ? '-' : !abonent.SubName ? abonent.Name : abonent.Name + '\n' + abonent.SubName);
                            row++
                        }
                        row--
                    }
                    worksheet.mergeCells(`'C'${previos_abonent_row}':C'${row}`);
                    worksheet.getCell(`'C'${previos_abonent_row}`).alignment = { horizontal: 'center', vertical: 'middle', wrapText: true }
                    borderThin(worksheet, `'C'${previos_abonent_row}`)
                    worksheet.getCell(`'C'${previos_abonent_row}`).value = phone.InternalNumber;
                    worksheet.mergeCells(`'D'${previos_abonent_row}':D'${row}`);
                    worksheet.getCell(`'D'${previos_abonent_row}`).alignment = { horizontal: 'center', vertical: 'middle', wrapText: true }
                    borderThin(worksheet, `'D'${previos_abonent_row}`)
                    worksheet.getCell(`'D'${previos_abonent_row}`).value = (!phone.CityNumber ? phone.MobileNumber : !phone.MobileNumber ? phone.CityNumber : phone.CityNumber + '\n' + phone.MobileNumber);
                    row++;
                }
                row--;
            }
            worksheet.mergeCells(`'A'${previos_row}':A'${row}`);
            worksheet.getCell(`'A'${previos_row}`).alignment = { horizontal: 'center', vertical: 'middle', wrapText: true }
            worksheet.getCell(`'A'${previos_row}`).value = cabinet.CabName;
            borderThin(worksheet, `'A'${previos_row}`)
        }
        row++;
    }

    // 4. Генерация буфера
    const buffer = await workbook.xlsx.writeBuffer();
    const data = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    saveAs(data, 'Export.xlsx');
}

export default function ExportToExcel(props: {}) {

    // const [isClient, setIsClient] = useState(false)

    // useEffect(() => {
    //     setIsClient(true)
    // }, [])

    return (<div>{
        // !isClient ? null :
            <Link href="">
                <div className="font-weight-200 padding-left flex color-blue">
                    <img src="@../../img/excel-50.png" className='size-50x50' alt='' />
                    <h3 className='font-weight-200' onClick={exportToFile}>Сохранить в Excel</h3>
                </div>
            </Link>
    }</div>

    )
}



// <button onClick={exportToExcel}> Выгрузка в Excell </button> 
//     <a className="flex" href=''>
//         <img src="@../../img/excel-50.png" className='size-50x50' alt='' />
//         <h3 className='font-weight-200' onClick={exportToExcel}>Сохранить в Excel</h3>
//     </a>

