import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useEffect, useState } from 'react';


export default function ProfileScreen() {

const [products, setProducts] = useState([]);
useEffect(() => {
fetch('https://api.buchet.uz/api/products/chocolate?limit=20&offset=0')
.then(res => res.json())
.then(json => setProducts(json?.products))
.catch(error => console.error('Error fetching products:', error));
}, []);

return (
<ThemedView style={styles.container}>
<SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
<Text style={styles.text}>Profile Screen</Text>
<View style={styles.hero}>
<Text style={styles.text}>Profile Hero Section</Text>

<Text style={{
fontSize: 14,
fontWeight: 'bold',
color: '#fff',

}}>Profile Hero Section</Text>

</View>

<ScrollView style={styles.gridScroll} contentContainerStyle={styles.grid}>
{
products?.map((product: any) => (
<View key={product?._id} style={styles.card}>
<Image source={{ uri: `https://tfstorage.buchet.uz/api/files/${product?.files[0]}` }} style={styles.image} />
<View style={{ padding: Spacing.two }}>
<Text style={styles.product_name} numberOfLines={2} ellipsizeMode="tail">{product?.name}</Text>
<Text style={{
fontSize: 14,
}}>{product?.cost} so'm</Text>
</View>
</View>
))
}
</ScrollView>

</SafeAreaView>
</ThemedView>
);
}

const styles = StyleSheet.create({
container: {
flex: 1,
justifyContent: 'center',
flexDirection: 'row',
padding: Spacing.one,
},
safeArea: {
flex: 1,
paddingHorizontal: Spacing.four,
alignItems: 'center',
gap: Spacing.three,
maxWidth: MaxContentWidth,
},
text: {
fontSize: 24,
fontWeight: 'bold',
color: '#f32222',
},
hero: {
width: '100%',
maxWidth: MaxContentWidth,
height: 200,
backgroundColor: '#e89898',
borderRadius: 10,
padding: Spacing.four,


},
gridScroll: {
flex: 1,
width: '100%',
maxWidth: MaxContentWidth,
},
grid: {
flexDirection: 'row',
flexWrap: 'wrap',
justifyContent: 'space-between',
gap: Spacing.three,
paddingBottom: BottomTabInset + Spacing.three,
},
card: {
flexGrow: 1,
flexBasis: '40%',
height: 200,
backgroundColor: '#e89898',
borderRadius: 10,
// padding: Spacing.four,
},
image: {
width: '100%',
height: 100,
borderTopLeftRadius: 10,
borderTopRightRadius: 10,
},
product_name: {
fontSize: 16,
fontWeight: 'bold',
textTransform: 'capitalize',
},



});
