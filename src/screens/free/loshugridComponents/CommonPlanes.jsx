import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { ScaledSheet, s, vs, ms } from 'react-native-size-matters';
import { ScrollView } from 'react-native-gesture-handler';

const CommonPlanes = ({
    horizontalPlanes = [],
    verticalPlanes = [],
    diagonalPlanes = [],
    smallArrows = []
}) => {
    const getPlaneTypeName = (plane, type, index) => {
        if (plane.arrowData?.arrowName) return plane.arrowData.arrowName;
        switch (type) {
            case 'horizontal': return `Horizontal Plane ${plane.row || index + 1}`;
            case 'vertical': return `Vertical Plane ${plane.column || plane.row || index + 1}`;
            case 'diagonal': return `Diagonal Plane ${index + 1}`;
            case 'smallArrows': return `Small Arrow ${index + 1}`;
            default: return `Plane ${index + 1}`;
        }
    };

    const getPlaneKey = (plane, type, index) => `${type}-${plane.column || plane.row || index}`;

    const allPlanes = [
        ...horizontalPlanes.map((p, i) => ({ ...p, type: 'horizontal', index: i })),
        ...verticalPlanes.map((p, i) => ({ ...p, type: 'vertical', index: i })),
        ...diagonalPlanes.map((p, i) => ({ ...p, type: 'diagonal', index: i })),
        ...smallArrows.filter(p => p.count === 2).map((p, i) => ({ ...p, type: 'smallArrows', index: i }))
    ];

    const completePlanes = allPlanes.filter(p => (p.type === 'smallArrows' ? p.count === 2 : p.count === 3));
    const missingPlanes = allPlanes.filter(p => p.type !== 'smallArrows' && p.count === 0);
    const partialPlanes = allPlanes.filter(p => p.type !== 'smallArrows' && (p.count === 1 || p.count === 2));

    if (completePlanes.length + missingPlanes.length + partialPlanes.length === 0) return null;

    const renderNumbers = (numbers = [], present = []) => (
        <View style={styles.numbersContainer}>
            {numbers.map((num, i) => (
                <View
                    key={i}
                    style={[styles.numberCircle,
                    present.includes(num) ? styles.presentNumber : styles.absentNumber
                    ]}
                >
                    <Text style={styles.numberText}>{num}</Text>
                </View>
            ))}
        </View>
    );

    const renderPlane = (plane, status) => {
        const planeName = getPlaneTypeName(plane, plane.type, plane.index);
        const planeKey = getPlaneKey(plane, plane.type, plane.index);
        let bgColor, textColor;

        switch (status) {
            case 'complete':
                bgColor = styles.completeBg;
                textColor = styles.completeText;
                break;
            case 'missing':
                bgColor = styles.missingBg;
                textColor = styles.missingText;
                break;
            case 'partial':
                bgColor = styles.partialBg;
                textColor = styles.partialText;
                break;
        }

        return (
            <View key={planeKey} style={[styles.card, bgColor]}>
                <View style={styles.headerRow}>
                    <Text style={[styles.planeName, textColor]}>{planeName}</Text>
                    {renderNumbers(plane.values, plane.presentNumbers || [])}
                </View>

                {status === 'complete' && plane.arrowData?.present && (
                    <View>
                        <Text style={styles.subHeading}>Present Arrow</Text>
                        {plane.arrowData.present.map((item, idx) => (
                            <Text key={idx} style={styles.description}>{item}</Text>
                        ))}
                    </View>
                )}

                {status === 'missing' && plane.arrowData?.absent && (
                    <View>
                        <Text style={styles.subHeading}>{plane.arrowData.missingArrowName || 'Missing Arrow'}</Text>
                        {plane.arrowData.absent.map((item, idx) => (
                            <Text key={idx} style={styles.description}>{item}</Text>
                        ))}
                    </View>
                )}

                {status === 'partial' && plane.arrowData?.partialPlaneDescription && (
                    <Text style={styles.description}>{plane.arrowData.partialPlaneDescription}</Text>
                )}
            </View>
        );
    };

    const renderSection = (planes, title, status) => (
        <View style={styles.sectionBox}>
            <Text style={[styles.sectionTitle, status === 'complete' ? styles.completeText : status === 'missing' ? styles.missingText : styles.partialText]}>{title}</Text>
            {planes.map(p => renderPlane(p, status))}
        </View>
    );

    return (
        <ScrollView contentContainerStyle={styles.container}>
            {completePlanes.length > 0 && renderSection(completePlanes, '✅ Positive in your LoShu Grid', 'complete')}
            {missingPlanes.length > 0 && renderSection(missingPlanes, '❌ Negative in your LoShu Grid', 'missing')}
            {partialPlanes.length > 0 && renderSection(partialPlanes, '🌓 Partial in your LoShu Grid', 'partial')}
        </ScrollView>
    );
};

const styles = ScaledSheet.create({
    container: {
        padding: '10@ms',
        gap: '15@vs'
    },
    sectionBox: {
        padding: '10@ms',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: '8@ms'
    },
    sectionTitle: {
        fontSize: '16@ms',
        fontWeight: 'bold',
        marginBottom: '10@vs'
    },
    card: {
        padding: '10@ms',
        borderRadius: '8@ms',
        marginBottom: '10@vs',
        borderWidth: 1,
        borderColor: '#ccc'
    },
    planeName: {
        fontSize: '14@ms',
        fontWeight: '600'
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '8@vs'
    },
    numbersContainer: {
        flexDirection: 'row',
        gap: '4@ms'
    },
    numberCircle: {
        width: '28@ms',
        height: '28@ms',
        borderRadius: '14@ms',
        justifyContent: 'center',
        alignItems: 'center'
    },
    numberText: {
        fontSize: '12@ms'
    },
    presentNumber: {
        backgroundColor: '#3b82f6',
        color: '#fff'
    },
    absentNumber: {
        backgroundColor: '#e5e7eb',
        color: '#6b7280'
    },
    description: {
        fontSize: '12@ms',
        color: '#374151',
        textAlign: 'justify',
        marginBottom: '4@vs'
    },
    subHeading: {
        fontSize: '13@ms',
        fontWeight: 'bold',
        color: '#047857',
        marginBottom: '4@vs'
    },
    completeBg: {
        backgroundColor: '#dcfce7'
    },
    completeText: {
        color: '#065f46'
    },
    missingBg: {
        backgroundColor: '#fee2e2'
    },
    missingText: {
        color: '#991b1b'
    },
    partialBg: {
        backgroundColor: '#fef9c3'
    },
    partialText: {
        color: '#92400e'
    }
});

export default CommonPlanes;

// import React from 'react';
// import { View, Text, FlatList } from 'react-native';
// import { ScaledSheet, moderateScale } from 'react-native-size-matters';

// const CommonPlanes = ({
//   horizontalPlanes = [],
//   verticalPlanes = [],
//   diagonalPlanes = [],
//   smallArrows = [],
// }) => {
//   const getPlaneTypeName = (plane, type, index) => {
//     if (plane.arrowData?.arrowName) return plane.arrowData.arrowName;

//     switch (type) {
//       case 'horizontal':
//         return `Horizontal Plane ${plane.row || index + 1}`;
//       case 'vertical':
//         return `Vertical Plane ${plane.column || plane.row || index + 1}`;
//       case 'diagonal':
//         return `Diagonal Plane ${index + 1}`;
//       case 'smallArrows':
//         return `Small Arrow ${index + 1}`;
//       default:
//         return `Plane ${index + 1}`;
//     }
//   };

//   const getPlaneKey = (plane, type, index) => {
//     switch (type) {
//       case 'horizontal':
//         return `${type}-${plane.row || index}`;
//       case 'vertical':
//         return `${type}-${plane.column || plane.row || index}`;
//       default:
//         return `${type}-${index}`;
//     }
//   };

//   const allPlanes = [
//     ...horizontalPlanes.map((p, i) => ({ ...p, type: 'horizontal', index: i })),
//     ...verticalPlanes.map((p, i) => ({ ...p, type: 'vertical', index: i })),
//     ...diagonalPlanes.map((p, i) => ({ ...p, type: 'diagonal', index: i })),
//     ...smallArrows
//       .filter(p => p.count === 2)
//       .map((p, i) => ({ ...p, type: 'smallArrows', index: i })),
//   ];

//   const completePlanes = allPlanes.filter(p =>
//     p.type === 'smallArrows' ? p.count === 2 : p.count === 3
//   );
//   const missingPlanes = allPlanes.filter(
//     p => p.type !== 'smallArrows' && p.count === 0
//   );
//   const partialPlanes = allPlanes.filter(
//     p => p.type !== 'smallArrows' && (p.count === 1 || p.count === 2)
//   );

//   if (
//     completePlanes.length === 0 &&
//     missingPlanes.length === 0 &&
//     partialPlanes.length === 0
//   ) {
//     return null;
//   }

//   const renderPlane = (plane, status) => {
//     const planeName = getPlaneTypeName(plane, plane.type, plane.index);
//     const planeKey = getPlaneKey(plane, plane.type, plane.index);

//     let borderColor = '#ccc';
//     let bgColor = '#fff';
//     let textColor = '#333';

//     if (status === 'complete') {
//       borderColor = '#86efac';
//       bgColor = '#f0fdf4';
//       textColor = '#166534';
//     } else if (status === 'missing') {
//       borderColor = '#fca5a5';
//       bgColor = '#fef2f2';
//       textColor = '#991b1b';
//     } else if (status === 'partial') {
//       borderColor = '#facc15';
//       bgColor = '#fefce8';
//       textColor = '#92400e';
//     }

//     return (
//       <View key={planeKey} style={[styles.card, { borderColor, backgroundColor: bgColor }]}>
//         <View style={styles.cardHeader}>
//           <Text style={[styles.title, { color: textColor }]}>{planeName}</Text>
//           <View style={styles.numContainer}>
//             {plane.values?.map((num, idx) => {
//               const isPresent = plane.presentNumbers?.includes(num);
//               return (
//                 <View
//                   key={`${planeKey}-num-${idx}`}
//                   style={[
//                     styles.numBubble,
//                     {
//                       backgroundColor: isPresent ? '#3b82f6' : '#e5e7eb',
//                     },
//                   ]}
//                 >
//                   <Text style={{ color: isPresent ? '#fff' : '#6b7280' }}>{num}</Text>
//                 </View>
//               );
//             })}
//           </View>
//         </View>

//         {status === 'complete' &&
//           plane.arrowData?.present?.length > 0 && (
//             <View style={styles.section}>
//               <Text style={[styles.sectionTitle, { color: '#166534' }]}>Present Arrow</Text>
//               {plane.arrowData.present.map((text, idx) => (
//                 <Text key={`present-${planeKey}-${idx}`} style={styles.sectionText}>
//                   {text}
//                 </Text>
//               ))}
//             </View>
//           )}

//         {status === 'missing' &&
//           plane.arrowData?.absent?.length > 0 && (
//             <View style={styles.section}>
//               <Text style={[styles.sectionTitle, { color: '#991b1b' }]}>
//                 {plane.arrowData.missingArrowName || 'Missing Arrow'}
//               </Text>
//               {plane.arrowData.absent.map((text, idx) => (
//                 <Text key={`absent-${planeKey}-${idx}`} style={styles.sectionText}>
//                   {text}
//                 </Text>
//               ))}
//             </View>
//           )}

//         {status === 'partial' &&
//           plane.arrowData?.partialPlaneDescription && (
//             <View style={styles.section}>
//               <Text style={styles.sectionText}>
//                 {plane.arrowData.partialPlaneDescription}
//               </Text>
//             </View>
//           )}
//       </View>
//     );
//   };

//   return (
//     <View style={styles.container}>
//       {completePlanes.length > 0 && (
//         <View style={styles.sectionBox}>
//           <Text style={[styles.heading, { color: '#166534' }]}>✅ Positive in your LoShu Grid</Text>
//           {completePlanes.map(plane => renderPlane(plane, 'complete'))}
//         </View>
//       )}

//       {missingPlanes.length > 0 && (
//         <View style={styles.sectionBox}>
//           <Text style={[styles.heading, { color: '#991b1b' }]}>❌ Negative in your LoShu Grid</Text>
//           {missingPlanes.map(plane => renderPlane(plane, 'missing'))}
//         </View>
//       )}

//       {partialPlanes.length > 0 && (
//         <View style={styles.sectionBox}>
//           <Text style={[styles.heading, { color: '#92400e' }]}>🌓 Partial in your LoShu Grid</Text>
//           {partialPlanes.map(plane => renderPlane(plane, 'partial'))}
//         </View>
//       )}
//     </View>
//   );
// };

// const styles = ScaledSheet.create({
//   container: {
//     padding: '12@s',
//     gap: '20@vs',
//   },
//   sectionBox: {
//     borderWidth: 1,
//     borderColor: '#e5e7eb',
//     borderRadius: '10@s',
//     padding: '10@s',
//     marginBottom: '20@vs',
//   },
//   heading: {
//     fontSize: '16@ms',
//     fontWeight: 'bold',
//     marginBottom: '10@vs',
//   },
//   card: {
//     padding: '12@s',
//     borderRadius: '10@s',
//     borderWidth: 1,
//     marginBottom: '10@vs',
//   },
//   cardHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: '8@vs',
//   },
//   title: {
//     fontSize: '14@ms',
//     fontWeight: '600',
//     flex: 1,
//   },
//   numContainer: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     gap: '6@s',
//   },
//   numBubble: {
//     width: '28@s',
//     height: '28@vs',
//     borderRadius: '14@s',
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: '4@s',
//     marginBottom: '4@vs',
//   },
//   section: {
//     marginTop: '10@vs',
//   },
//   sectionTitle: {
//     fontSize: '13@ms',
//     fontWeight: '600',
//     marginBottom: '6@vs',
//   },
//   sectionText: {
//     fontSize: '12@ms',
//     textAlign: 'justify',
//     color: '#374151',
//     marginBottom: '4@vs',
//   },
// });

// export default CommonPlanes;