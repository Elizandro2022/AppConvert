
import { StatusBar } from 'expo-status-bar';
import { KeyboardAvoidingView, Platform, StyleSheet, Text,  View,Button,ScrollView } from 'react-native';
import { styles } from './App.styles';
import { currencies} from './src/constants/correncies';

export default function App() {
  return (
    
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height' }>
      <ScrollView style={styles.scrollView}>
      <View style={styles.content}>
      
         <StatusBar style="light" />
         
         <View style={styles.header}>
              <Text style={styles.title}>Coversor de moedas</Text>
              <Text style={styles.subTitle}>Converta valores de diferentes meodas</Text>
         </View>
              <View style={styles.card}>
                <Text style={styles.label}> De:</Text>
                <View>
                     {currencies.map(currency => ( 
                        <Button variant='primary'
                        key={currency.code} 
                        currency={currency}
                        title={currency.name}>
                           
                        </Button>
                      ))}
                      </View>

                </View>
              
       </View>
       </ScrollView>
    </KeyboardAvoidingView>
    
  );
}
