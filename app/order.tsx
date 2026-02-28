import { useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import SearchBar from '../components/SearchBar'; 

const food_list = [
  { id: '1', name: ' Chicken Adobo' },
  { id: '2', name: ' Pork Sinigang' },
  { id: '3', name: ' Halo Halo' }, 
    { id: '4', name: ' Lechon' },
    { id: '5', name: ' Pancit' },
    { id: '6', name: ' Lumpia' },
    { id: '7', name: ' Puto Maya' },
    { id: '8', name: ' Bibingka' },
    { id: '9', name: ' suman ' },
];

export default function OrderPage() {
  const [search, setSearch] = useState('');

  const filteredFood = food_list.filter(item => 
    item.name.toLowerCase().includes(search.toLowerCase())
  );


  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      <SearchBar value={search} onChangeText={setSearch} />
      
      <FlatList
        data={filteredFood}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ padding: 20, borderBottomWidth: 1, borderColor: '#eee' }}>
            <Text style={{ fontSize: 18 }}>{item.name}</Text>
          </View>
        )}
      />
    </View>
  );
}