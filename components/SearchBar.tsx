import {Text, TextInput, View} from "react-native";
import Feather from "@expo/vector-icons/Feather";

interface Props {
    placeholder: string;
    onPress?: () => void;
}

export const SearchBar = ({onPress, placeholder}: Props) => {
    return (
        <View className={'flex-row items-center bg-dark-200 rounded-full px-5 py-1'}>
            <Feather name={'search'} size={20} color={'#ab9bff'}/>
            <TextInput onPress={onPress}
                       placeholderTextColor={'#ab9bff'} className={'flex-1 ml-2 text-white'}
                       placeholder={placeholder} value={''} onChangeText={text => {
            }}/>
        </View>
    );
};
