// ...existing code...
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#f8f9fa',
    width: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 12,
  },
  placeholderBox: {
    width: '90%',
    height: 140,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  input: {
    width: '90%',
    height: 44,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 10,
    borderRadius: 6,
    marginBottom: 8,
    backgroundColor: '#fff',
  },
  buttonWrap: {
    width: '90%',
    marginTop: 12,
  },
  flatListItem: {
    width: '90%',
    padding: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 6,
    backgroundColor: '#fff',
    marginBottom: 8,
  },
  centerText: {
    textAlign: 'center',
  },
  error: {
    color: 'red',
    marginTop: 8,
  },
  loadingText: {
    fontSize: 16,
    color: '#333',
  },
});

export default styles;
// ...existing code...