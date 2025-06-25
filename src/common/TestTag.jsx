import { Text } from "react-native";
import { moderateScale, scale } from "react-native-size-matters";
import { Colors } from "./color";

export const H1 = ({ text }) => <Text
    style={{
        fontSize: scale(26),
        textAlign: 'center',
        fontWeight: 'bold',
        marginVertical: moderateScale(15),
        color: Colors.black
    }}
>
    {text}
</Text>

export const H2 = ({ text, style }) => <Text
    style={{
        fontSize: scale(16),
        fontWeight: 'bold',
        color: Colors.heading,
        ...style
    }}
>
    {text}
</Text>

export const Para = ({ text, style }) => <Text
    style={{
        fontSize: scale(14),
        fontWeight: 400,
        marginVertical: moderateScale(10),
        color: Colors.text,
        lineHeight: 25,
        textAlign: 'justify',
        ...style
    }}
>
    {text}
</Text>

export const Spara = ({ text }) => <Text
    style={{
        fontSize: scale(11),
        fontWeight: 400,
        marginVertical: moderateScale(10),
        color: Colors.text,
        lineHeight: 25
    }}
>
    {text}
</Text>