import * as React from 'react';

export function TestComponent() {
    const [a] = React.useState([1, 2, 3]);

    if (a.length > 5) {
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const [b] = React.useState();
        // eslint-disable-next-line react-hooks/rules-of-hooks
        React.useEffect(() => {
            console.info(b);
        }, [b]);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const c = React.useCallback(() => {
        console.info(a);
    });

    React.useEffect(() => {
        c();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
        <div onClick={() => console.info('click')}>
            {a.map((v) => (
                // eslint-disable-next-line @eslint-react/no-missing-key
                <span>{v}</span>
            ))}
        </div>
    );
}
