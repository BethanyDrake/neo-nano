import { faInfoCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon, FontAwesomeIconProps } from "@fortawesome/react-fontawesome";
import { PropsWithChildren } from "react";
import styles from './InfoTooltip.module.css'

export const InfoTooltip = ({children, size }:PropsWithChildren & Pick<FontAwesomeIconProps, 'size'>)  => {

    return (<div className={styles.InfoTooltip}><FontAwesomeIcon size={size} className={styles.icon} icon={faInfoCircle}/><div className={styles.infoPanel}>{children}</div> </div>)
}