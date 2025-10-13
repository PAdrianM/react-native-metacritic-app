import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export const BackIcon = (props) => (
    <Ionicons name="arrow-back" size={24} color="black" {...props}/>   
);

export const InfoIcon = (props) => (
    <MaterialCommunityIcons name="information-slab-circle-outline" size={24} color="white" {...props}/>
);