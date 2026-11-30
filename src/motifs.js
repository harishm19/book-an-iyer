import { StyleSheet, View } from 'react-native';
import { colors } from './theme';

function Swastik({ color, size = 22 }) {
  const thick = 2;
  const hook = size * 0.36;
  return (
    <View style={{ width: size, height: size }}>
      <View style={[styles.barV, { backgroundColor: color, width: thick, height: size, left: size / 2 - thick / 2 }]} />
      <View style={[styles.barH, { backgroundColor: color, height: thick, width: size, top: size / 2 - thick / 2 }]} />
      <View style={[styles.barH, { backgroundColor: color, height: thick, width: hook, top: 0, left: size / 2 - thick / 2 }]} />
      <View style={[styles.barV, { backgroundColor: color, width: thick, height: hook, top: size / 2 - thick / 2, right: 0 }]} />
      <View style={[styles.barH, { backgroundColor: color, height: thick, width: hook, bottom: 0, right: size / 2 - thick / 2 }]} />
      <View style={[styles.barV, { backgroundColor: color, width: thick, height: hook, bottom: size / 2 - thick / 2, left: 0 }]} />
    </View>
  );
}

function Chakra({ color, size = 22 }) {
  return (
    <View style={[styles.circle, { width: size, height: size, borderColor: color }]}>
      <View style={[styles.spokeV, { backgroundColor: color, height: size - 6 }]} />
      <View style={[styles.spokeH, { backgroundColor: color, width: size - 6 }]} />
      <View style={[styles.dot, { backgroundColor: color }]} />
    </View>
  );
}

function Chakram({ color, size = 22 }) {
  return (
    <View style={[styles.circle, { width: size, height: size, borderColor: color, borderWidth: 3 }]}>
      <View style={[styles.circle, { width: size * 0.45, height: size * 0.45, borderColor: color }]} />
    </View>
  );
}

function Namam() {
  return (
    <View style={styles.namam}>
      <View style={[styles.namamArm, { height: 14, backgroundColor: colors.cream }]} />
      <View style={[styles.namamArm, { height: 18, backgroundColor: colors.saffron }]} />
      <View style={[styles.namamArm, { height: 14, backgroundColor: colors.cream }]} />
    </View>
  );
}

function Diya({ color }) {
  return (
    <View style={styles.center}>
      <View style={styles.flame} />
      <View style={[styles.lamp, { backgroundColor: color }]} />
    </View>
  );
}

function Damaru({ color }) {
  return (
    <View style={styles.center}>
      <View style={[styles.triUp, { borderBottomColor: color }]} />
      <View style={[styles.triDown, { borderTopColor: color }]} />
    </View>
  );
}

function Sangu({ color }) {
  return (
    <View style={styles.center}>
      <View style={[styles.conchMouth, { borderColor: color }]} />
      <View style={[styles.conchBody, { backgroundColor: color }]} />
    </View>
  );
}

export function MotifStrip({ tone = 'gold' }) {
  const color = tone === 'gold' ? colors.gold : colors.maroon;
  return (
    <View style={styles.strip}>
      {[
        <Swastik key="swastik" color={color} />,
        <Diya key="diya" color={color} />,
        <Chakra key="chakra" color={color} />,
        <Namam key="namam" />,
        <Damaru key="damaru" color={color} />,
        <Sangu key="sangu" color={color} />,
        <Chakram key="chakram" color={color} />,
      ].map((motif) => (
        <View key={motif.key} style={styles.slot}>
          {motif}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  strip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    alignSelf: 'center',
    width: '100%',
    maxWidth: 360,
    height: 40,
    marginTop: 6,
  },
  slot: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  barV: { position: 'absolute' },
  barH: { position: 'absolute' },
  circle: { borderWidth: 2, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  spokeV: { position: 'absolute', width: 2 },
  spokeH: { position: 'absolute', height: 2 },
  dot: { width: 5, height: 5, borderRadius: 3 },
  namam: { flexDirection: 'row', alignItems: 'flex-end', gap: 2, height: 20 },
  namamArm: { width: 3, borderRadius: 2 },
  center: { alignItems: 'center' },
  flame: { width: 6, height: 8, borderRadius: 4, backgroundColor: '#F2B705' },
  lamp: { width: 16, height: 7, borderBottomLeftRadius: 8, borderBottomRightRadius: 8, marginTop: -1 },
  triUp: {
    width: 0,
    height: 0,
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderBottomWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  triDown: {
    width: 0,
    height: 0,
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderTopWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    marginTop: 1,
  },
  conchMouth: { width: 10, height: 8, borderRadius: 6, borderWidth: 2 },
  conchBody: { width: 5, height: 10, borderBottomLeftRadius: 5, borderBottomRightRadius: 5, marginTop: -1 },
});
