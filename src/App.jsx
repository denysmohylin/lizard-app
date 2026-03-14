import React, { useState } from 'react';
import { Layout, Typography, Grid, Card, Button, Modal, Tag, Spin } from 'antd';
import { SoundOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';

const { Header, Content } = Layout;
const { Title, Text } = Typography;
const { useBreakpoint } = Grid;

// English alphabet with phonetic pronunciation (IPA) and animal icons
const alphabetData = [
  { letter: 'A', word: 'Ant', ipa: '/ænt/', audioText: 'Ant', icon: '🐜' },
  { letter: 'B', word: 'Beaver', ipa: '/ˈbiː.və/', audioText: 'Beaver', icon: '🦫' },
  { letter: 'C', word: 'Cat', ipa: '/kæt/', audioText: 'Cat', icon: '🐱' },
  { letter: 'D', word: 'Dog', ipa: '/dɒɡ/', audioText: 'Dog', icon: '🐶' },
  { letter: 'E', word: 'Elephant', ipa: '/ˈel.ɪ.fənt/', audioText: 'Elephant', icon: '🐘' },
  { letter: 'F', word: 'Fox', ipa: '/fɒks/', audioText: 'Fox', icon: '🦊' },
  { letter: 'G', word: 'Goat', ipa: '/ɡəʊt/', audioText: 'Goat', icon: '🐐' },
  { letter: 'H', word: 'Horse', ipa: '/hɔːs/', audioText: 'Horse', icon: '🐴' },
  { letter: 'I', word: 'Ice Cream', ipa: '/aɪs ˈkriːm/', audioText: 'Ice Cream', icon: '🍦' },
  { letter: 'J', word: 'Jaguar', ipa: '/ˈdʒæɡ.wɑː/', audioText: 'Jaguar', icon: '🐆' },
  { letter: 'K', word: 'Kangaroo', ipa: '/ˌkæŋ.ɡəˈruː/', audioText: 'Kangaroo', icon: '🦘' },
  { letter: 'L', word: 'Lizard', ipa: '/ˈlaɪ.zəd/', audioText: 'Lizard', icon: '🦎' },
  { letter: 'M', word: 'Monkey', ipa: '/ˈmʌŋ.ki/', audioText: 'Monkey', icon: '🐒' },
  { letter: 'N', word: 'Nightingale', ipa: '/ˈnaɪt.ɪŋ.geɪl/', audioText: 'Nightingale', icon: '🐦' },
  { letter: 'O', word: 'Owl', ipa: '/aʊl/', audioText: 'Owl', icon: '🦉' },
  { letter: 'P', word: 'Pig', ipa: '/pɪɡ/', audioText: 'Pig', icon: '🐷' },
  { letter: 'Q', word: 'Queen', ipa: '/kwiːn/', audioText: 'Queen', icon: '👸' },
  { letter: 'R', word: 'Rabbit', ipa: '/ˈræb.ɪt/', audioText: 'Rabbit', icon: '🐇' },
  { letter: 'S', word: 'Snake', ipa: '/sneɪk/', audioText: 'Snake', icon: '🐍' },
  { letter: 'T', word: 'Tiger', ipa: '/ˈtaɪ.ɡə/', audioText: 'Tiger', icon: '🐯' },
  { letter: 'U', word: 'Unicorn', ipa: '/ˈjuː.nɪ.kɔːn/', audioText: 'Unicorn', icon: '🦄' },
  { letter: 'V', word: 'Volcano', ipa: '/ˈvɒl.kə.nəʊ/', audioText: 'Volcano', icon: '🌋' },
  { letter: 'W', word: 'Wolf', ipa: '/wʊlf/', audioText: 'Wolf', icon: '🐺' },
  { letter: 'X', word: 'X-ray Fish', ipa: '/ˈeks reɪ fɪʃ/', audioText: 'X ray fish', icon: '🐟' },
  { letter: 'Y', word: 'Yak', ipa: '/jæk/', audioText: 'Yak', icon: '🐂' },
  { letter: 'Z', word: 'Zebra', ipa: '/ˈziː.brə/', audioText: 'Zebra', icon: '🦓' },
];

function App() {
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const screens = useBreakpoint();

  // Track which letter is currently playing
  const [playingLetter, setPlayingLetter] = useState(null);

  const playPronunciation = (text, letter) => {
    if ('speechSynthesis' in window) {
      // Stop any currently playing audio
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 1.1;
      utterance.pitch = 1;

      const voices = window.speechSynthesis.getVoices();
      const currentVoices = voices.filter((voice) => voice.lang.startsWith('en'));
      if (currentVoices.length > 0) {
        utterance.voice = currentVoices[5];
      }

      utterance.onstart = () => {
        setIsPlaying(true);
        setPlayingLetter(letter);
      };
      utterance.onend = () => {
        setIsPlaying(false);
        setPlayingLetter(null);
      };
      utterance.onerror = () => {
        setIsPlaying(false);
        setPlayingLetter(null);
      };

      window.speechSynthesis.speak(utterance);
    }
  };

  const handleLetterClick = (item) => {
    setSelectedLetter(item);
    setShowModal(true);
    playPronunciation(item.audioText, item.letter);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedLetter(null);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setPlayingLetter(null);
  };

  const handleReplay = () => {
    if (selectedLetter) {
      playPronunciation(selectedLetter.audioText, selectedLetter.letter);
    }
  };

  const cardVariants = {
    hover: { scale: 1.05, y: -5 },
    tap: { scale: 0.95 },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <Layout className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header className="bg-white shadow-sm py-4 px-6">
        <Title level={1} className="text-center text-indigo-600 m-0">
          <SoundOutlined /> English Alphabet Learning
        </Title>
      </Header>

      <Content className="p-6">
        <div className="max-w-6xl mx-auto">
          <Text className="text-center text-gray-600 mb-8 block">
            Click on any letter to hear its pronunciation!
          </Text>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
          >
            {alphabetData.map((item, index) => (
              <motion.div key={item.letter} variants={itemVariants}>
                <Card
                  hoverable
                  onClick={() => handleLetterClick(item)}
                  className="h-40 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 relative"
                  styles={{
                    hover: { borderColor: '#1890ff', transform: 'translateY(-5px)' },
                    body: { padding: '12px' },
                  }}
                >
                  <div className="text-center w-full">
                    <motion.div variants={cardVariants} whileHover="hover" whileTap="tap">
                      <Text
                        className="text-5xl font-bold text-indigo-600 mb-1 block"
                        style={{ fontFamily: 'Arial, sans-serif' }}
                      >
                        {item.letter}
                      </Text>
                      <Tag color="blue" className="text-sm font-medium mb-1">
                        {item.word}
                      </Tag>
                      <div className="text-4xl mt-1">{item.icon}</div>
                    </motion.div>
                  </div>
                  {/* Small speaker icon button */}
                  <div className="absolute bottom-2 right-2">
                    <motion.button
                      variants={cardVariants}
                      whileHover="hover"
                      whileTap="tap"
                      onClick={(e) => {
                        e.stopPropagation();
                        playPronunciation(item.audioText, item.letter);
                      }}
                      className="p-2 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors"
                      title="Play pronunciation"
                    >
                      {playingLetter === item.letter && isPlaying ? (
                        <Spin size="small" />
                      ) : (
                        <SoundOutlined style={{ fontSize: '16px' }} />
                      )}
                    </motion.button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <Modal
          open={showModal}
          onClose={handleCloseModal}
          onCancel={handleCloseModal}
          footer={null}
          width={screens.sm ? 500 : '90%'}
          styles={{
            body: { padding: '24px' },
          }}
        >
          {selectedLetter && (
            <div className="text-center">
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              >
                <Text
                  className="text-8xl font-bold text-indigo-600 mb-4 block"
                  style={{ fontFamily: 'Arial, sans-serif' }}
                >
                  {selectedLetter.letter}
                </Text>

                <Text className="text-2xl text-gray-700 mb-2 block">{selectedLetter.word}</Text>

                <Tag color="blue" className="text-xl font-mono mb-4">
                  {selectedLetter.ipa}
                </Tag>

                <div className="text-6xl mb-4">{selectedLetter.icon}</div>

                <div className="mt-6">
                  <Button
                    type="primary"
                    size="large"
                    icon={isPlaying ? <Spin /> : <SoundOutlined />}
                    onClick={handleReplay}
                    disabled={isPlaying}
                    className="px-8"
                  >
                    {isPlaying ? 'Playing...' : 'Play Pronunciation'}
                  </Button>
                </div>

                <Text className="text-sm text-gray-500 mt-4 block">
                  Click the button to hear the correct pronunciation
                </Text>
              </motion.div>
            </div>
          )}
        </Modal>
      </Content>
    </Layout>
  );
}

export default App;