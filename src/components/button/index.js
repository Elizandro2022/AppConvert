import { Button, TouchableOpacity } from "react-native";
import { Colors } from "../../styles";
import {styles} from "./styles";

export function Button(){
    return( 
        
                <TouchableOpacity style={styles.button}>
                    <Text>Botão</Text>
                </TouchableOpacity>
           
    )

}
