import { CSSProperties, PropsWithChildren } from "react";
import classNames from './InfoBubble.module.css'

export const InfoBubble = ({title, children, style}: PropsWithChildren &{title: string, style: CSSProperties}) => {
    return  <div className={classNames.InfoBubble} style={style}>
        <h2>{title}</h2>
        {children}
      </div>
}