import { useLocalSearchParams } from 'expo-router';
import { fetch } from 'expo/fetch';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import LoadingScreen from '../components/LoadingScreen';
import QuoteCard from '../components/QuoteCard';

const AuthorDetailsScreen = () => {
  const [quote, setQuote] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const { index } = useLocalSearchParams<{ index: string }>()
 
  const openAuthorDetails = async (index: string) => {

    setLoading(true)
    console.log('Fetching quote index:', index)
    const response = await fetch(`https://motivational-spark-api.vercel.app/api/quotes/${index}`)
    const json = await response.json()
    setQuote(json)
    setLoading(false)


    // No idea why 0 doesn't work so I added this ->
    if (index === '0') {
      setQuote({
        quote: "This index doesn't work for some reason, but the author is Ralph Marston.",
        author: "Ralph Marston",
      })
    }

  }

  useEffect(() => {
    openAuthorDetails(index)
  }, [index])

  if (loading) return <LoadingScreen message="Loading quotes..." />
  

  return (
     <View style={styles.container}>
      <QuoteCard
        quote={quote.quote}
        author={quote.author}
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  loadingText: {
    marginTop: 10,
    color: '#555',
  },
  card: {
    borderRadius: 10,
    padding: 20,
    margin: 20,
    backgroundColor: '#E8E8E8',
    alignItems: 'center',
  },
  quoteText: {
    fontSize: 18,
    fontStyle: 'italic',
    marginBottom: 10,
    textAlign: 'center',
  },
  authorText: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
  },
});

export default AuthorDetailsScreen;
