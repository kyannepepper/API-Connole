import { router } from 'expo-router';
import { fetch } from 'expo/fetch';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import LoadingScreen from '../components/LoadingScreen';
import QuoteCard from '../components/QuoteCard';

const AllQuotesScreen = () => {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const fetchQuoteData = async () => {
    setLoading(true)
    const response = await fetch('https://motivational-spark-api.vercel.app/api/quotes');
    const json = await response.json()

    await new Promise(resolve => setTimeout(resolve, 1000)) // I added this just to make sure and show the loading sign.
    
    setData(json)
    setLoading(false)
  }

  useEffect(() => {
    fetchQuoteData();
  }, [])

  if (loading) return <LoadingScreen message="Loading quotes..." />

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingVertical: 20 }}>
      {data.map((item, index) => (
        <QuoteCard
          key={index}
          quote={item.quote}
          author={item.author}
          hint="Tap to view author"
          onPress={() => router.push({ pathname: '/author_details', params: { index } })}
        />
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F5F7FA',
  },
});

export default AllQuotesScreen;
