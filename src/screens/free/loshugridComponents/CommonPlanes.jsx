import React from 'react';
import { View, Text } from 'react-native';
import { ScaledSheet, moderateScale, ms, scale, vs } from 'react-native-size-matters';
import { Colors } from '../../../common/color';
import { H2C, Para, Sparac } from '../../../common/TestTag';

const CommonPlanes = ({ horizontalPlanes = [], verticalPlanes = [], diagonalPlanes = [], smallArrows = [] }) => {
    const allPlanes = [
        ...horizontalPlanes.map((p, i) => ({ ...p, type: 'horizontal', index: i })),
        ...verticalPlanes.map((p, i) => ({ ...p, type: 'vertical', index: i })),
        ...diagonalPlanes.map((p, i) => ({ ...p, type: 'diagonal', index: i })),
        ...smallArrows.filter(p => p.count === 2).map((p, i) => ({ ...p, type: 'smallArrows', index: i }))
    ];

    const completePlanes = allPlanes.filter(p => (p.type === 'smallArrows' ? p.count === 2 : p.count === 3));
    const missingPlanes = allPlanes.filter(p => p.type !== 'smallArrows' && p.count === 0);
    const partialPlanes = allPlanes.filter(p => p.type !== 'smallArrows' && (p.count === 1 || p.count === 2));

    if (!completePlanes.length && !missingPlanes.length && !partialPlanes.length) return null;

    const getPlaneTitle = (plane, type, index) => {
        if (plane.arrowData?.arrowName) return plane.arrowData.arrowName;
        switch (type) {
            case 'horizontal': return `Horizontal Plane ${plane.row || index + 1}`;
            case 'vertical': return `Vertical Plane ${plane.column || plane.row || index + 1}`;
            case 'diagonal': return `Diagonal Plane ${index + 1}`;
            case 'smallArrows': return `Small Arrow ${index + 1}`;
            default: return `Plane ${index + 1}`;
        }
    };

    const renderNumbers = (values = [], present = [], planeNumber = []) => (
        <View style={styles.numbersRow}>
            {values.map((num, i) => (
                <View
                    key={i}
                    style={[
                        styles.numberCircle,
                        present.includes(num) ? styles.presentNumber : styles.absentNumber
                    ]}
                >
                    <Text style={styles.numberText}>{planeNumber[i]}</Text>
                </View>
            ))}
        </View>
    );

    const renderPlane = (plane, status) => {
        const title = getPlaneTitle(plane, plane.type, plane.index);
        const key = `${plane.type}-${plane.column || plane.row || plane.index}`;

        const bgStyle = styles[`${status}Bg`];
        const textStyle = styles[`${status}Text`];

        return (
            <View key={key} style={[styles.card, bgStyle]}>
                <View style={styles.headerRow}>
                    <H2C color={textStyle} text={title} />
                    {renderNumbers(plane.values, plane.presentNumbers, plane.planeNumber || [])}
                </View>

                {status === 'complete' && plane.arrowData?.present?.length > 0 && (
                    <>
                        <Sparac color="#047857" text="Present Arrow" />
                        {plane.arrowData.present.map((desc, idx) => (
                            <Para key={idx} text={desc} />
                        ))}
                    </>
                )}

                {status === 'missing' && plane.arrowData?.absent?.length > 0 && (
                    <>
                        <Sparac color="red" text={plane.arrowData.missingArrowName || 'Missing Arrow'} />
                        {plane.arrowData.absent.map((desc, idx) => (
                            <Para key={idx} text={desc} />
                        ))}
                    </>
                )}

                {status === 'partial' && plane.arrowData?.partialPlaneDescription && (
                    <Para text={plane.arrowData.partialPlaneDescription} />
                )}
            </View>
        );
    };

    const renderSection = (planes, label, status) => (
        <View style={{ marginTop: moderateScale(20) }} key={status}>
            <Text style={[styles.sectionTitle, styles[`${status}Text`]]}>{label}</Text>
            {planes.map(p => renderPlane(p, status))}
        </View>
    );

    return (
        <>
            {completePlanes.length > 0 && renderSection(completePlanes, 'Positive in your LoShu Grid', 'complete')}
            {missingPlanes.length > 0 && renderSection(missingPlanes, 'Negative in your LoShu Grid', 'missing')}
            {partialPlanes.length > 0 && renderSection(partialPlanes, 'Partial in your LoShu Grid', 'partial')}

            {/* {completePlanes.length > 0 && renderSection(completePlanes, '✅ Positive in your LoShu Grid', 'complete')}
            {missingPlanes.length > 0 && renderSection(missingPlanes, '❌ Negative in your LoShu Grid', 'missing')}
            {partialPlanes.length > 0 && renderSection(partialPlanes, '🌓 Partial in your LoShu Grid', 'partial')} */}
        </>
    );
};

const styles = ScaledSheet.create({
    sectionTitle: {
        fontSize: scale(17),
        marginBottom: vs(10),
        fontWeight: 'bold'
    },
    card: {
        padding: ms(10),
        borderRadius: ms(8),
        marginBottom: vs(10),
        borderWidth: 1,
        borderColor: '#ccc'
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: vs(8)
    },
    numbersRow: {
        flexDirection: 'row',
        gap: ms(4)
    },
    numberCircle: {
        width: ms(28),
        height: ms(28),
        borderRadius: ms(14),
        justifyContent: 'center',
        alignItems: 'center'
    },
    numberText: {
        color: '#fff',
        fontSize: ms(12)
    },
    presentNumber: {
        backgroundColor: Colors.secondary
    },
    absentNumber: {
        backgroundColor: '#a5a5a5ff',
        opacity: 0.6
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