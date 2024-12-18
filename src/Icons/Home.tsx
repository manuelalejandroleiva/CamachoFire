import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Svg, { Path, Circle, G } from "react-native-svg";



interface Props{
  color:string
}


const Home = ({color}:Props) => {
  return (
    <Svg
      
    width="19"
    height="21"
    fill="none"
    viewBox="0 0 19 21"
  >
    <Path
      fill={color}
      d="M2.75 20.625C2.13125 20.625 1.60175 20.4049 1.1615 19.9646C0.7205 19.5236 0.5 18.9937 0.5 18.375V8.25C0.5 7.89375 0.579875 7.55625 0.739625 7.2375C0.898625 6.91875 1.11875 6.65625 1.4 6.45L8.15 1.3875C8.35625 1.2375 8.57187 1.125 8.79688 1.05C9.02188 0.975 9.25625 0.9375 9.5 0.9375C9.74375 0.9375 9.97812 0.975 10.2031 1.05C10.4281 1.125 10.6438 1.2375 10.85 1.3875L17.6 6.45C17.8813 6.65625 18.1017 6.91875 18.2615 7.2375C18.4205 7.55625 18.5 7.89375 18.5 8.25V18.375C18.5 18.9937 18.2799 19.5236 17.8396 19.9646C17.3986 20.4049 16.8687 20.625 16.25 20.625H11.75V12.75H7.25V20.625H2.75Z"
    />
    </Svg>
  )
}

export default Home

const styles = StyleSheet.create({})