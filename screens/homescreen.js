import { View, Text, Button, StyleSheet} from "react-native-web";

export default function HomeScreen({ navigation }){
    return(
        <View>
            <Text>Tela incial</Text>
            <Button tittle="Ir para detalhes" onPress={ () => navigation.navigate}></Button>
        </View>
    )
}   ''