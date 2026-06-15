import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Ionicons from '@expo/vector-icons/Ionicons';

// import das telas
import Login from '../pages/login';
import DashBoard from '../pages/dashboard';
import Cadastro from '../pages/cadastro';
import Registro from '../pages/registro';
import Relatorio from '../pages/relatorio';

// import dos navegadores
const Stack = createStackNavigator();
const Draw = createDrawerNavigator();

function MenuSuperior() {
    return (
        <Draw.Navigator
            screenOptions={({ route }) => ({
                headerShown: true,
                
                // === NOVO DESIGN DO CABEÇALHO (DARK / NEON) ===
                headerTintColor: '#00c8ff', // Cor do ícone hambúrguer (Azul Neon)
                headerStyle: {
                    backgroundColor: '#071421', // Fundo escuro igual ao card
                    elevation: 0, // Remove linha/sombra no Android
                    shadowOpacity: 0, // Remove linha/sombra no iOS
                },
                headerTitleStyle: {
                    color: '#fff', // Texto do título em branco
                    fontWeight: 'bold',
                },
                // =============================================

                drawerActiveTintColor: '#00c8ff', // Troquei para o azul neon para combinar com o dashboard!
                drawerInactiveTintColor: '#777',
                drawerIcon: ({ color, size, focused }) => {
                    let nomeIcone = 'menu-outline';

                    if (route.name === 'Estação Meteorológica') {
                        nomeIcone = focused ? 'cloud' : 'cloud-outline'; // Ícone de nuvem combina mais com o clima!
                    }

                    if (route.name === 'Cadastro') {
                        nomeIcone = focused ? 'person-add' : 'person-add-outline';
                    }
                    if (route.name === 'Relatório') { // Corrigido o nome com acento para bater com o Screen
                        nomeIcone = focused ? 'document-text' : 'document-text-outline';
                    }
                    return <Ionicons name={nomeIcone} size={size} color={color} />
                }
            })}
        > 
            <Draw.Screen name='Estação Meteorológica' component={DashBoard} options={{headerTitleAlign: 'center'}} />
            <Draw.Screen name='Cadastro' component={Cadastro} />
            <Draw.Screen name='Relatório' component={Relatorio} />
        </Draw.Navigator>
    )
}

export default function Rotas() {
    return (
        <Stack.Navigator>
            <Stack.Screen name='Login' component={Login} options={{ headerShown: false }} />
            <Stack.Screen name='Inicio' component={MenuSuperior} options={{ headerShown: false , title: ''}} />
            <Stack.Screen name='Registro' component={Registro} options={{ title: 'Registro de usuário', headerShown: false }} />
        </Stack.Navigator>
    )
}