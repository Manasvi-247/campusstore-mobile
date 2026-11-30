import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import TrendingStrip from '@/components/TrendingStrip';
import { Palette } from '@/constants/palette';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar style="light" />

      <View style={styles.topBar}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>CS</Text>
        </View>
        <View style={styles.brandBlock}>
          <Text style={styles.appName}>CampusStore</Text>
          <Text style={styles.tagline}>Ready for your next class</Text>
        </View>
        <View style={styles.iconButton}>
          <Text style={styles.iconText}>≡</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <View style={styles.locationRow}>
          <View style={styles.locationPill}>
            <Text style={styles.locationLabel}>DELIVERING TO</Text>
            <Text style={styles.locationText}>Uniworld 1 & 2 Hostels</Text>
            <Text style={styles.locationSub}>Electronic City, Bengaluru</Text>
          </View>
          <View style={styles.openPill}>
            <Text style={styles.openText}>Open till 10 PM</Text>
          </View>
        </View>

        <Text style={styles.headline}>
          What do you{'\n'}need for{'\n'}class <Text style={styles.headlineAccent}>today?</Text>
        </Text>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search pens, snacks, bottles, lamps..."
            placeholderTextColor={Palette.muted}
            returnKeyType="search"
          />
        </View>

        <View style={styles.heroWrap}>
          <View style={styles.heroShadow} />
          <View style={styles.heroCard}>
            <View style={styles.heroTopRow}>
              <View style={styles.heroSticker}>
                <Text style={styles.heroStickerText}>STUFF FOR A{'\n'}COOLER SEMESTER</Text>
              </View>
              <View style={styles.smiley}>
                <Text style={styles.smileyText}>: )</Text>
              </View>
            </View>
            <Text style={styles.heroTitle}>CAMPU$</Text>
            <View style={styles.heroBottomRow}>
              <Text style={styles.heroFooter}>YOUR CAMPUS{'\n'}YOUR ESSENTIALS</Text>
              <Text style={styles.heroBadge}>STUDENT</Text>
            </View>
          </View>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoTile}>
            <Text style={styles.infoValue}>8 AM</Text>
            <Text style={styles.infoLabel}>Opens</Text>
          </View>
          <View style={styles.infoTile}>
            <Text style={styles.infoValue}>Gate 2</Text>
            <Text style={styles.infoLabel}>Pickup</Text>
          </View>
          <View style={styles.infoTile}>
            <Text style={styles.infoValue}>15 min</Text>
            <Text style={styles.infoLabel}>To hostel</Text>
          </View>
        </View>

        <TrendingStrip />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <View style={styles.sectionTag}>
            <Text style={styles.sectionTagText}>NEW</Text>
          </View>
        </View>
        <Text style={styles.sectionIntro}>
          Everything you grab between lectures, all in one place. Browse stationery for your notes,
          snacks for late study nights, bottles for the long walk across campus, and room essentials
          that make your hostel feel like home.
        </Text>

        <View style={styles.promoCard}>
          <View style={styles.promoTextBlock}>
            <Text style={styles.promoTitle}>FRESH{'\n'}DROPS</Text>
            <Text style={styles.promoText}>New campus picks{'\n'}every Monday morning</Text>
          </View>
          <View style={styles.promoSticker}>
            <Text style={styles.promoStickerText}>SMALL{'\n'}STEPS{'\n'}BIG{'\n'}GRADES</Text>
          </View>
        </View>

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>START YOUR{'\n'}SEMESTER</Text>
          <Text style={styles.footerArrow}>⟶</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Palette.ink,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: Palette.purple,
    borderWidth: 2,
    borderColor: Palette.lime,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: Palette.ink,
    fontSize: 16,
    fontWeight: '900',
  },
  brandBlock: {
    flex: 1,
    marginLeft: 12,
  },
  appName: {
    color: Palette.white,
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  tagline: {
    color: Palette.muted,
    fontSize: 13,
    marginTop: 2,
  },
  iconButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: Palette.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    color: Palette.ink,
    fontSize: 22,
    fontWeight: '700',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  locationPill: {
    flex: 1,
    backgroundColor: Palette.inkSoft,
    borderWidth: 1,
    borderColor: Palette.inkLine,
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginRight: 10,
  },
  locationLabel: {
    color: Palette.lime,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  locationText: {
    color: Palette.white,
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  locationSub: {
    color: Palette.muted,
    fontSize: 12,
    marginTop: 2,
  },
  openPill: {
    backgroundColor: Palette.lime,
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 12,
    transform: [{ rotate: '-4deg' }],
  },
  openText: {
    color: Palette.ink,
    fontSize: 12,
    fontWeight: '800',
  },
  headline: {
    color: Palette.white,
    fontSize: 40,
    lineHeight: 44,
    fontWeight: '900',
    letterSpacing: -1.5,
    marginTop: 28,
  },
  headlineAccent: {
    color: Palette.purple,
    fontStyle: 'italic',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.white,
    borderRadius: 999,
    paddingHorizontal: 18,
    marginTop: 24,
    height: 56,
  },
  searchIcon: {
    color: Palette.ink,
    fontSize: 22,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: Palette.ink,
    fontSize: 16,
    height: '100%',
  },
  heroWrap: {
    marginTop: 32,
    marginBottom: 8,
  },
  heroShadow: {
    position: 'absolute',
    top: 10,
    left: 8,
    right: -4,
    bottom: -10,
    backgroundColor: Palette.purple,
    borderRadius: 24,
    transform: [{ rotate: '3deg' }],
  },
  heroCard: {
    backgroundColor: Palette.lime,
    borderRadius: 24,
    padding: 18,
    transform: [{ rotate: '-2deg' }],
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  heroSticker: {
    backgroundColor: Palette.purple,
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 10,
    transform: [{ rotate: '-8deg' }],
  },
  heroStickerText: {
    color: Palette.ink,
    fontSize: 12,
    fontWeight: '900',
    lineHeight: 14,
  },
  smiley: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Palette.white,
    borderWidth: 2,
    borderColor: Palette.ink,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '90deg' }],
  },
  smileyText: {
    color: Palette.ink,
    fontSize: 18,
    fontWeight: '900',
  },
  heroTitle: {
    color: Palette.ink,
    fontSize: 64,
    fontWeight: '900',
    letterSpacing: -3,
    marginTop: 14,
  },
  heroBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 6,
  },
  heroFooter: {
    color: Palette.ink,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  heroBadge: {
    color: Palette.ink,
    fontSize: 20,
    fontWeight: '900',
    fontStyle: 'italic',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 28,
  },
  infoTile: {
    flex: 1,
    backgroundColor: Palette.white,
    borderRadius: 18,
    paddingVertical: 14,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  infoValue: {
    color: Palette.ink,
    fontSize: 16,
    fontWeight: '900',
  },
  infoLabel: {
    color: '#5C5C5C',
    fontSize: 12,
    marginTop: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 36,
  },
  sectionTitle: {
    color: Palette.white,
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: -0.8,
  },
  sectionTag: {
    backgroundColor: Palette.purple,
    borderRadius: 6,
    paddingVertical: 3,
    paddingHorizontal: 8,
    marginLeft: 10,
    transform: [{ rotate: '6deg' }],
  },
  sectionTagText: {
    color: Palette.ink,
    fontSize: 11,
    fontWeight: '900',
  },
  sectionIntro: {
    color: '#CFCFCF',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
  },
  promoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Palette.purple,
    borderRadius: 24,
    padding: 20,
    marginTop: 24,
  },
  promoTextBlock: {
    flex: 1,
  },
  promoTitle: {
    color: Palette.ink,
    fontSize: 34,
    lineHeight: 34,
    fontWeight: '900',
    letterSpacing: -1,
  },
  promoText: {
    color: Palette.ink,
    fontSize: 13,
    marginTop: 8,
  },
  promoSticker: {
    backgroundColor: Palette.ink,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 4,
    transform: [{ rotate: '-8deg' }],
  },
  promoStickerText: {
    color: Palette.white,
    fontSize: 14,
    lineHeight: 15,
    fontWeight: '900',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 36,
  },
  footerText: {
    color: Palette.white,
    fontSize: 20,
    lineHeight: 22,
    fontWeight: '900',
    fontStyle: 'italic',
    transform: [{ rotate: '-3deg' }],
  },
  footerArrow: {
    color: Palette.lime,
    fontSize: 36,
    marginLeft: 14,
  },
});
