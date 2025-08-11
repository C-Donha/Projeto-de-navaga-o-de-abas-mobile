import { View, Text, Button, StyleSheet} from "react-native-web";

export default function DetailsScreen({ navigation }){
    return(
        <View>
            <Text>Tela incial</Text>
            <Button tittle="Voltar para detalhes" onPress={ () => navigation.goBack}></Button>
        </View>
    )
}