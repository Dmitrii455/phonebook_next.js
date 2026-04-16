import ExportToExcel from "./ExporttoExcel";
import React, { memo } from 'react';

// Для устранения ошибки hydration mismatches. Text content does not match server-rendered HTML ссылка: https://nextjs.org/docs/messages/react-hydration-error
import dynamic from 'next/dynamic';
const NoSSR = dynamic(() => import('./ExporttoExcel'), { ssr: false })

// Оборачиваю компонент ExportToExcel в функцию memo, чтобы компонент не перерисовывался. Отрисовывается только при первой загрузке страницы
const ChildComponent = memo(() => {
    console.log('Child render');
    return (
        <NoSSR />
    )
});


export default function Header(props: { visible: boolean, updateData: Function }) {
    const clientUrl = process.env.NEXT_PUBLIC_PHONEBOOK_URI;
    // Типизация события: React.MouseEvent<ТЭГ, ТипСобытия>
    const loginClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault(); // Предотвратить переход по ссылке
        props.updateData(!props.visible);
    };
    return (
        <div>
            <div className="width-100pct flex justify-content-space-between">
                <div>
                    <h1 className="color-blue-2e9bfe font-weight-200 padding-left">Телефонный справочник КГБУЗ КДЦ "Вивея"</h1>
                </div>
                <div>
                    <h2>
                        <a className="color-blue-2e9bfe font-weight-200 padding-right" href={clientUrl} onClick={loginClick}>{props.visible ? 'Вход' : 'Выход'}</a>
                    </h2>
                </div>
            </div>
            <div className='flex background-color-white'>
                <a className="flex" href={clientUrl}>
                    <img src="@../../img/phonebook.png" className='size-50x50' alt='' />
                    <h3 className='font-weight-200'>Просмотр справочника</h3>
                </a>
                <ChildComponent />

            </div>
        </div>
    )
}

