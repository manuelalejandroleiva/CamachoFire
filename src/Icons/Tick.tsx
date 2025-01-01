import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Svg, { Path, Circle, G, Mask, Rect } from "react-native-svg";



interface Props {
    color: string,
    colorsecundary:string
}


const Tick = ({ color,colorsecundary }: Props) => {
    return (
        <Svg width="20" height="21" viewBox="0 0 20 21" fill="none" >
            <Mask id="mask0_6636_15599" maskUnits="userSpaceOnUse" x="0" y="0" width="20" height="21">
                <Rect y="0.5" width="20" height="20" fill={color} />
            </Mask>
            <G mask="url(#mask0_6636_15599)">
                <Path d="M7.95827 15.146C7.84716 15.146 7.743 15.1285 7.64577 15.0935C7.54855 15.0591 7.45827 15.0002 7.37494 14.9168L3.79161 11.3335C3.63883 11.1807 3.56577 10.9827 3.57244 10.7393C3.57966 10.4966 3.65966 10.2988 3.81244 10.146C3.96522 9.99322 4.15966 9.91683 4.39577 9.91683C4.63188 9.91683 4.82633 9.99322 4.97911 10.146L7.95827 13.1252L15.0208 6.06266C15.1736 5.90989 15.3716 5.8335 15.6149 5.8335C15.8577 5.8335 16.0555 5.90989 16.2083 6.06266C16.3611 6.21544 16.4374 6.41322 16.4374 6.656C16.4374 6.89933 16.3611 7.09739 16.2083 7.25016L8.54161 14.9168C8.45827 15.0002 8.368 15.0591 8.27077 15.0935C8.17355 15.1285 8.06938 15.146 7.95827 15.146Z" fill={colorsecundary} />
            </G>
        </Svg>
    )
}

export default Tick

const styles = StyleSheet.create({})