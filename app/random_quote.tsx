import { fetch } from 'expo/fetch';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import LoadingScreen from '../components/LoadingScreen';
import QuoteCard from '../components/QuoteCard';

const RandomQuoteScreen = () => {
  const [quote, setQuote] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  const fetchRandomQuote = async () => {
    setLoading(true)
    const response = await fetch('https://motivational-spark-api.vercel.app/api/quotes')
    const json = await response.json()

    const randomIndex = Math.floor(Math.random() * json.length)
    const randomQuote = json[randomIndex]

    await new Promise(resolve => setTimeout(resolve, 500)) // I added this just to make sure and show the loading sign.

    setQuote(randomQuote)
    setLoading(false)
  }

  useEffect(() => {
    fetchRandomQuote()
  }, [])

  if (loading) return <LoadingScreen message="Loading quote..." />

  return (
    <View style={styles.container}>
      <QuoteCard
        quote={quote.quote}
        author={quote.author}
        hint="(Tap for another)"
        onPress={fetchRandomQuote} 
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});

export default RandomQuoteScreen;
