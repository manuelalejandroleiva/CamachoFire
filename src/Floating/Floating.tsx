import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { tw } from '@/lib';


interface Props {
    onPress: () => void;
    text:string
}

const FloatingButton = ({ onPress,text }: Props) => {
    return (
        <TouchableOpacity
            style={tw`absolute bottom-5 right-5 w-25 h-15 rounded-full bg-blue-700 justify-center items-center shadow-lg`}
            onPress={onPress}
        >
            <Text style={tw`text-white text-2xl font-bold`}>{text}</Text>
        </TouchableOpacity>
    );
};

export default FloatingButton;
