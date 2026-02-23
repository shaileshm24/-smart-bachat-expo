import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, RadialGradient, Stop, Circle, Polygon, Ellipse, Path, G } from 'react-native-svg';

interface AbstractShapesProps {
  variant?: 'circles' | 'polygons' | 'waves' | 'mixed';
  colors?: string[];
  opacity?: number;
  style?: ViewStyle;
}

export const AbstractShapes: React.FC<AbstractShapesProps> = ({
  variant = 'mixed',
  colors = ['#ffffff', '#e0e0e0'],
  opacity = 0.15,
}) => {
  const renderCircles = () => (
    <G opacity={opacity}>
      <Defs>
        <RadialGradient id="circleGrad1" cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor={colors[0]} stopOpacity={0.4} />
          <Stop offset="100%" stopColor={colors[0]} stopOpacity={0} />
        </RadialGradient>
        <RadialGradient id="circleGrad2" cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor={colors[1] || colors[0]} stopOpacity={0.3} />
          <Stop offset="100%" stopColor={colors[1] || colors[0]} stopOpacity={0} />
        </RadialGradient>
      </Defs>
      <Circle cx="85%" cy="20%" r="80" fill="url(#circleGrad1)" />
      <Circle cx="10%" cy="70%" r="60" fill="url(#circleGrad2)" />
      <Circle cx="70%" cy="80%" r="40" fill="url(#circleGrad1)" />
    </G>
  );

  const renderPolygons = () => (
    <G opacity={opacity}>
      <Defs>
        <LinearGradient id="polyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor={colors[0]} stopOpacity={0.3} />
          <Stop offset="100%" stopColor={colors[0]} stopOpacity={0.1} />
        </LinearGradient>
      </Defs>
      <Polygon points="150,10 180,60 120,60" fill="url(#polyGrad)" transform="translate(100, 20)" />
      <Polygon points="200,80 240,130 160,130" fill="url(#polyGrad)" transform="translate(-50, 40)" />
      <Polygon points="80,50 100,90 60,90" fill="url(#polyGrad)" transform="translate(200, 60)" />
    </G>
  );

  const renderWaves = () => (
    <G opacity={opacity * 0.8}>
      <Defs>
        <LinearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <Stop offset="0%" stopColor={colors[0]} stopOpacity={0.2} />
          <Stop offset="50%" stopColor={colors[0]} stopOpacity={0.1} />
          <Stop offset="100%" stopColor={colors[0]} stopOpacity={0.2} />
        </LinearGradient>
      </Defs>
      <Path
        d="M0,60 Q80,20 160,60 T320,60 L320,120 L0,120 Z"
        fill="url(#waveGrad)"
        transform="translate(0, 80)"
      />
    </G>
  );

  const renderMixed = () => (
    <>
      {renderCircles()}
      {renderPolygons()}
    </>
  );

  return (
    <Svg style={StyleSheet.absoluteFill} preserveAspectRatio="xMidYMid slice">
      {variant === 'circles' && renderCircles()}
      {variant === 'polygons' && renderPolygons()}
      {variant === 'waves' && renderWaves()}
      {variant === 'mixed' && renderMixed()}
    </Svg>
  );
};

export default AbstractShapes;

