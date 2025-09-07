// Document demo https://docs.expo.dev/versions/v54.0.0/sdk/audio/

import { useAudioPlayer } from 'expo-audio';
import { Button, StyleSheet, View } from 'react-native';

const audioSource = require('../assets/test.mp3');

export default function AudioRecorder() {
  console.log(audioSource, '==========');
  
  const player = useAudioPlayer(audioSource);

  const handlePlay = () => {
    try {
      console.log(player, 'play');
      
      player.play();
    } catch (error) {
      console.error('error:', error);
    }
  };

  const handleReplay = () => {
    try {
      player.seekTo(0);
      player.play();
    } catch (error) {
      console.error('error:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Button title="Play Sound" onPress={handlePlay} />
      <Button title="Replay Sound" onPress={handleReplay} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 10,
  },
});
