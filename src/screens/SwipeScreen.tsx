import { useMemo, useState } from 'react';
import {
  Dimensions,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useMockData } from '../hooks/useMockData';
import { GearListing } from '../types/models';

const { width } = Dimensions.get('window');
const CARD_WIDTH = Math.min(width - 32, 430);
const CARD_HEIGHT = 610;
const SWIPE_THRESHOLD = width * 0.28;

type SwipeDirection = 'left' | 'right';

export function SwipeScreen() {
  const { listings } = useMockData();
  const insets = useSafeAreaInsets();
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedListing, setSelectedListing] = useState<GearListing | null>(null);

  const visibleListings = useMemo(
    () => listings.slice(activeIndex, activeIndex + 3),
    [activeIndex, listings]
  );

  const handleSwiped = () => {
    setActiveIndex((currentIndex) => Math.min(currentIndex + 1, listings.length));
  };

  const resetDeck = () => {
    setActiveIndex(0);
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 12 }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>GearSwap</Text>
          <Text style={styles.title}>Discover trades</Text>
        </View>
        <View style={styles.countPill}>
          <Text style={styles.countText}>{Math.max(listings.length - activeIndex, 0)} left</Text>
        </View>
      </View>

      <View style={styles.deck}>
        {visibleListings.length > 0 ? (
          visibleListings
            .map((listing, stackIndex) => (
              <SwipeCard
                key={listing.id}
                listing={listing}
                stackIndex={stackIndex}
                isActive={stackIndex === 0}
                onOpenDetails={setSelectedListing}
                onSwiped={handleSwiped}
              />
            ))
            .reverse()
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No more gear nearby</Text>
            <Text style={styles.emptyText}>Refresh the deck to browse the mock listings again.</Text>
            <Pressable style={styles.resetButton} onPress={resetDeck}>
              <Text style={styles.resetButtonText}>Refresh</Text>
            </Pressable>
          </View>
        )}
      </View>

      <View style={styles.actionRow}>
        <View style={[styles.actionHint, styles.passHint]}>
          <Text style={styles.actionLabel}>Pass</Text>
        </View>
        <View style={[styles.actionHint, styles.likeHint]}>
          <Text style={styles.actionLabel}>Interested</Text>
        </View>
      </View>

      <ProductDetailsModal
        listing={selectedListing}
        onClose={() => setSelectedListing(null)}
      />
    </View>
  );
}

interface SwipeCardProps {
  listing: GearListing;
  stackIndex: number;
  isActive: boolean;
  onOpenDetails: (listing: GearListing) => void;
  onSwiped: (direction: SwipeDirection) => void;
}

function SwipeCard({
  listing,
  stackIndex,
  isActive,
  onOpenDetails,
  onSwiped
}: SwipeCardProps) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const finishSwipe = (direction: SwipeDirection) => {
    translateX.value = 0;
    translateY.value = 0;
    onSwiped(direction);
  };

  const panGesture = Gesture.Pan()
    .enabled(isActive)
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    })
    .onEnd(() => {
      if (Math.abs(translateX.value) > SWIPE_THRESHOLD) {
        const direction: SwipeDirection = translateX.value > 0 ? 'right' : 'left';
        translateX.value = withTiming(direction === 'right' ? width * 1.4 : -width * 1.4, {
          duration: 220
        });
        translateY.value = withTiming(translateY.value * 1.15, { duration: 220 }, () => {
          runOnJS(finishSwipe)(direction);
        });
        return;
      }

      translateX.value = withSpring(0, { damping: 18, stiffness: 160 });
      translateY.value = withSpring(0, { damping: 18, stiffness: 160 });
    });

  const animatedStyle = useAnimatedStyle(() => {
    const rotate = interpolate(
      translateX.value,
      [-width / 2, 0, width / 2],
      [-12, 0, 12],
      Extrapolation.CLAMP
    );

    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value + stackIndex * 12 },
        { rotate: `${rotate}deg` },
        { scale: 1 - stackIndex * 0.045 }
      ],
      opacity: 1 - stackIndex * 0.16
    };
  });

  const passStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [-160, -60], [1, 0], Extrapolation.CLAMP)
  }));

  const likeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateX.value, [60, 160], [0, 1], Extrapolation.CLAMP)
  }));

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[styles.card, animatedStyle]}>
        <View style={styles.imageShell}>
          <Pressable onPress={() => onOpenDetails(listing)} disabled={!isActive}>
            <Image source={{ uri: listing.imageUrl }} style={styles.productImage} />
          </Pressable>
          <Animated.View style={[styles.swipeBadge, styles.passBadge, passStyle]}>
            <Text style={styles.passBadgeText}>PASS</Text>
          </Animated.View>
          <Animated.View style={[styles.swipeBadge, styles.likeBadge, likeStyle]}>
            <Text style={styles.likeBadgeText}>TRADE</Text>
          </Animated.View>
        </View>

        <View style={styles.cardBody}>
          <View style={styles.nameRow}>
            <View style={styles.nameCopy}>
              <Text style={styles.gearName}>{listing.title}</Text>
              <Text style={styles.brandText}>{listing.brand}</Text>
            </View>
            <View style={styles.priceBlock}>
              <Text style={styles.priceLabel}>Secondary</Text>
              <Text style={styles.priceValue}>{listing.estimatedPrice ?? 'Market TBD'}</Text>
            </View>
          </View>

          <View style={styles.metaGrid}>
            <MetaItem label="Name" value={listing.model} />
            <MetaItem label="Brand" value={listing.brand} />
            <MetaItem label="Condition" value={listing.condition ?? 'Seller review pending'} />
            <MetaItem label="Location" value={listing.location} />
          </View>
        </View>
      </Animated.View>
    </GestureDetector>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metaItem}>
      <Text style={styles.metaLabel}>{label}</Text>
      <Text style={styles.metaValue}>{value}</Text>
    </View>
  );
}

interface ProductDetailsModalProps {
  listing: GearListing | null;
  onClose: () => void;
}

function ProductDetailsModal({ listing, onClose }: ProductDetailsModalProps) {
  if (!listing) {
    return null;
  }

  const specs = Object.entries(listing.specs ?? {});

  return (
    <Modal visible transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.modalBackdrop}>
        <View style={styles.modalPanel}>
          <View style={styles.modalHandle} />
          <ScrollView showsVerticalScrollIndicator={false}>
            <Image source={{ uri: listing.imageUrl }} style={styles.modalImage} />

            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalTitle}>{listing.title}</Text>
                <Text style={styles.modalSubtitle}>
                  {listing.brand} - {listing.condition ?? 'Condition pending'}
                </Text>
              </View>
              <Pressable style={styles.closeButton} onPress={onClose}>
                <Text style={styles.closeText}>Close</Text>
              </Pressable>
            </View>

            <SectionTitle title="Dynamic Specification Table" />
            <View style={styles.specTable}>
              {specs.map(([label, value]) => (
                <View key={label} style={styles.specRow}>
                  <Text style={styles.specLabel}>{label}</Text>
                  <Text style={styles.specValue}>{value}</Text>
                </View>
              ))}
            </View>

            <SectionTitle title="Included Items" />
            <View style={styles.checklist}>
              {(listing.includedItems ?? []).map((item) => (
                <View key={item} style={styles.checkItem}>
                  <Text style={styles.checkMark}>OK</Text>
                  <Text style={styles.checkText}>{item}</Text>
                </View>
              ))}
            </View>

            <SectionTitle title="Trade Preferences" />
            <View style={styles.preferenceBlock}>
              <Text style={styles.preferenceLabel}>Looking For</Text>
              {(listing.lookingFor ?? []).map((item) => (
                <Text key={item} style={styles.preferenceItem}>
                  {item}
                </Text>
              ))}
            </View>

            <View style={styles.preferenceBlock}>
              <Text style={styles.preferenceLabel}>Trade Flexibility</Text>
              <View style={styles.preferencePills}>
                {(listing.tradeFlexibility ?? []).map((item) => (
                  <View key={item} style={styles.preferencePill}>
                    <Text style={styles.preferencePillText}>{item}</Text>
                  </View>
                ))}
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

function SectionTitle({ title }: { title: string }) {
  return <Text style={styles.sectionTitle}>{title}</Text>;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#070b12',
    paddingHorizontal: 16,
    paddingBottom: 18
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18
  },
  eyebrow: {
    color: '#71e1c6',
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase'
  },
  title: {
    color: '#f7fbff',
    fontSize: 30,
    fontWeight: '800'
  },
  countPill: {
    backgroundColor: '#151c2b',
    borderColor: '#273247',
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 8
  },
  countText: {
    color: '#c9d4e6',
    fontSize: 13,
    fontWeight: '700'
  },
  deck: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center'
  },
  card: {
    backgroundColor: '#111827',
    borderColor: '#263142',
    borderRadius: 24,
    borderWidth: 1,
    height: CARD_HEIGHT,
    overflow: 'hidden',
    position: 'absolute',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 24 },
    shadowOpacity: 0.35,
    shadowRadius: 32,
    width: CARD_WIDTH
  },
  imageShell: {
    backgroundColor: '#0b1220',
    height: 390,
    overflow: 'hidden'
  },
  productImage: {
    height: '100%',
    resizeMode: 'cover',
    width: '100%'
  },
  swipeBadge: {
    borderRadius: 14,
    borderWidth: 3,
    paddingHorizontal: 18,
    paddingVertical: 10,
    position: 'absolute',
    top: 30
  },
  passBadge: {
    borderColor: '#ff6b6b',
    left: 24,
    transform: [{ rotate: '-14deg' }]
  },
  likeBadge: {
    borderColor: '#71e1c6',
    right: 24,
    transform: [{ rotate: '14deg' }]
  },
  passBadgeText: {
    color: '#ff8b8b',
    fontSize: 24,
    fontWeight: '900'
  },
  likeBadgeText: {
    color: '#71e1c6',
    fontSize: 24,
    fontWeight: '900'
  },
  cardBody: {
    gap: 18,
    padding: 18
  },
  nameRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between'
  },
  nameCopy: {
    flex: 1
  },
  gearName: {
    color: '#f7fbff',
    fontSize: 24,
    fontWeight: '800',
    lineHeight: 29
  },
  brandText: {
    color: '#91a1bb',
    fontSize: 15,
    fontWeight: '700',
    marginTop: 4
  },
  priceBlock: {
    alignItems: 'flex-end'
  },
  priceLabel: {
    color: '#7a879a',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase'
  },
  priceValue: {
    color: '#71e1c6',
    fontSize: 21,
    fontWeight: '900'
  },
  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  },
  metaItem: {
    backgroundColor: '#182233',
    borderColor: '#253247',
    borderRadius: 14,
    borderWidth: 1,
    minHeight: 64,
    padding: 11,
    width: '48%'
  },
  metaLabel: {
    color: '#76859c',
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 5,
    textTransform: 'uppercase'
  },
  metaValue: {
    color: '#e8eef8',
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 18
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'center',
    paddingTop: 10
  },
  actionHint: {
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
    minWidth: 130,
    paddingVertical: 13
  },
  passHint: {
    backgroundColor: '#21151a',
    borderColor: '#69303a'
  },
  likeHint: {
    backgroundColor: '#10231f',
    borderColor: '#2a6a5c'
  },
  actionLabel: {
    color: '#eef5ff',
    fontSize: 15,
    fontWeight: '800'
  },
  emptyState: {
    alignItems: 'center',
    backgroundColor: '#111827',
    borderColor: '#263142',
    borderRadius: 24,
    borderWidth: 1,
    gap: 12,
    padding: 28,
    width: CARD_WIDTH
  },
  emptyTitle: {
    color: '#f7fbff',
    fontSize: 22,
    fontWeight: '800'
  },
  emptyText: {
    color: '#91a1bb',
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center'
  },
  resetButton: {
    backgroundColor: '#71e1c6',
    borderRadius: 999,
    marginTop: 4,
    paddingHorizontal: 24,
    paddingVertical: 12
  },
  resetButtonText: {
    color: '#06110f',
    fontSize: 15,
    fontWeight: '900'
  },
  modalBackdrop: {
    backgroundColor: 'rgba(0, 0, 0, 0.68)',
    flex: 1,
    justifyContent: 'flex-end'
  },
  modalPanel: {
    backgroundColor: '#0f1724',
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    maxHeight: '92%',
    paddingBottom: 28,
    paddingHorizontal: 18,
    paddingTop: 10
  },
  modalHandle: {
    alignSelf: 'center',
    backgroundColor: '#3a4658',
    borderRadius: 999,
    height: 5,
    marginBottom: 14,
    width: 52
  },
  modalImage: {
    backgroundColor: '#182233',
    borderRadius: 20,
    height: 250,
    resizeMode: 'cover',
    width: '100%'
  },
  modalHeader: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: 14,
    justifyContent: 'space-between',
    marginTop: 18
  },
  modalTitle: {
    color: '#f7fbff',
    flexShrink: 1,
    fontSize: 25,
    fontWeight: '900',
    lineHeight: 31
  },
  modalSubtitle: {
    color: '#91a1bb',
    fontSize: 14,
    fontWeight: '700',
    marginTop: 6
  },
  closeButton: {
    backgroundColor: '#1b2536',
    borderColor: '#2d3b52',
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 9
  },
  closeText: {
    color: '#e8eef8',
    fontSize: 13,
    fontWeight: '800'
  },
  sectionTitle: {
    color: '#f7fbff',
    fontSize: 17,
    fontWeight: '900',
    marginBottom: 12,
    marginTop: 24
  },
  specTable: {
    borderColor: '#263142',
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden'
  },
  specRow: {
    backgroundColor: '#151e2e',
    borderBottomColor: '#263142',
    borderBottomWidth: 1,
    flexDirection: 'row',
    gap: 14,
    padding: 14
  },
  specLabel: {
    color: '#91a1bb',
    flex: 0.42,
    fontSize: 13,
    fontWeight: '800'
  },
  specValue: {
    color: '#e8eef8',
    flex: 0.58,
    fontSize: 13,
    fontWeight: '700',
    lineHeight: 19
  },
  checklist: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10
  },
  checkItem: {
    alignItems: 'center',
    backgroundColor: '#162131',
    borderColor: '#263142',
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 7,
    paddingHorizontal: 12,
    paddingVertical: 9
  },
  checkMark: {
    color: '#71e1c6',
    fontSize: 14,
    fontWeight: '900'
  },
  checkText: {
    color: '#e8eef8',
    fontSize: 13,
    fontWeight: '800'
  },
  preferenceBlock: {
    backgroundColor: '#151e2e',
    borderColor: '#263142',
    borderRadius: 16,
    borderWidth: 1,
    gap: 10,
    marginBottom: 12,
    padding: 14
  },
  preferenceLabel: {
    color: '#91a1bb',
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase'
  },
  preferenceItem: {
    color: '#f7fbff',
    fontSize: 15,
    fontWeight: '800'
  },
  preferencePills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  preferencePill: {
    backgroundColor: '#10231f',
    borderColor: '#2a6a5c',
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  preferencePillText: {
    color: '#8cf4db',
    fontSize: 13,
    fontWeight: '900'
  }
});
